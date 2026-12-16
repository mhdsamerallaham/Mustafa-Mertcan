"""
Blender 5.1 / MCP-for-Blender compatible pipeline script.
Prepares Mustafa Mertcan's 3D avatar (scale, pivot at feet, Prussian-blue-ready PBR materials,
idle/head-turn animation if rigged, Draco-compressed GLB export) and generates the sculptural
well floor + Prussian blue light pool mesh.

Usage:
  "C:\Program Files\Blender Foundation\Blender 5.1\blender.exe" --background --python scripts/blender_prepare_avatar.py
"""
import json
import math
import os
import sys
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parent.parent
RAW_GLB = ROOT / "raw_assets" / "model.glb"
OUT_AVATAR = ROOT / "public" / "assets" / "mustafa-avatar.glb"
OUT_FLOOR = ROOT / "public" / "assets" / "well-floor.glb"
OUT_META = ROOT / "public" / "assets" / "avatar-meta.json"
OUT_AVATAR.parent.mkdir(parents=True, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def compute_world_bbox(objects):
    min_v = Vector((float("inf"), float("inf"), float("inf")))
    max_v = Vector((float("-inf"), float("-inf"), float("-inf")))
    found = False
    for obj in objects:
        if obj.type != "MESH":
            continue
        found = True
        for corner in obj.bound_box:
            wc = obj.matrix_world @ Vector(corner)
            min_v.x = min(min_v.x, wc.x)
            min_v.y = min(min_v.y, wc.y)
            min_v.z = min(min_v.z, wc.z)
            max_v.x = max(max_v.x, wc.x)
            max_v.y = max(max_v.y, wc.y)
            max_v.z = max(max_v.z, wc.z)
    if not found:
        return Vector((0, 0, 0)), Vector((0, 0, 1.78))
    return min_v, max_v


def prepare_avatar():
    clear_scene()
    bpy.ops.import_scene.gltf(filepath=str(RAW_GLB))

    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    armatures = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"]

    # Create a clean root empty to normalize transform without breaking skinning
    root_empty = bpy.data.objects.new("AvatarRoot", None)
    bpy.context.scene.collection.objects.link(root_empty)

    top_level = [o for o in bpy.context.scene.objects if o.parent is None and o != root_empty]
    for obj in top_level:
        obj.parent = root_empty

    bpy.context.view_layer.update()
    min_v, max_v = compute_world_bbox(meshes)
    size = max_v - min_v
    height = max(size.z, 0.001)
    target_height = 1.78
    scale_factor = target_height / height

    root_empty.scale = (scale_factor, scale_factor, scale_factor)
    bpy.context.view_layer.update()

    min_v2, max_v2 = compute_world_bbox(meshes)
    center_x = (min_v2.x + max_v2.x) * 0.5
    center_y = (min_v2.y + max_v2.y) * 0.5
    root_empty.location = (-center_x, -center_y, -min_v2.z)
    bpy.context.view_layer.update()

    # Tune materials for Prussian blue pool lighting (#0d3b66 / #1f6bb8 + warm key)
    mat_count = 0
    for mat in bpy.data.materials:
        if not mat.use_nodes or not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == "BSDF_PRINCIPLED":
                mat_count += 1
                # Prevent overly plastic sheen under moody directional rim light
                rough_inp = node.inputs.get("Roughness")
                if rough_inp and not rough_inp.is_linked:
                    rough_inp.default_value = max(0.45, min(0.78, rough_inp.default_value))
                spec_inp = node.inputs.get("Specular IOR Level")
                if spec_inp and not spec_inp.is_linked:
                    spec_inp.default_value = 0.35

    # If rigged, add subtle Idle & HeadTurn actions
    has_rig = len(armatures) > 0
    bone_names = []
    if has_rig:
        arm = armatures[0]
        bone_names = [b.name for b in arm.pose.bones]
        head_bone = next((b for b in arm.pose.bones if "head" in b.name.lower()), None)
        spine_bone = next((b for b in arm.pose.bones if "spine" in b.name.lower()), None)

        bpy.context.scene.frame_start = 1
        bpy.context.scene.frame_end = 120
        if spine_bone:
            spine_bone.rotation_mode = "XYZ"
            for frame, angle in [(1, 0.0), (60, 0.025), (120, 0.0)]:
                spine_bone.rotation_euler = (angle, 0.0, 0.0)
                spine_bone.keyframe_insert(data_path="rotation_euler", frame=frame)
        if head_bone:
            head_bone.rotation_mode = "XYZ"
            for frame, yaw in [(1, 0.0), (40, 0.14), (80, -0.14), (120, 0.0)]:
                head_bone.rotation_euler = (0.0, 0.0, yaw)
                head_bone.keyframe_insert(data_path="rotation_euler", frame=frame)

    min_f, max_f = compute_world_bbox(meshes)
    meta = {
        "source": RAW_GLB.name,
        "meshCount": len(meshes),
        "armatureCount": len(armatures),
        "hasRig": has_rig,
        "bones": bone_names[:30],
        "materialCount": mat_count,
        "normalizedHeight": round(max_f.z - min_f.z, 3),
        "bboxMin": [round(min_f.x, 3), round(min_f.y, 3), round(min_f.z, 3)],
        "bboxMax": [round(max_f.x, 3), round(max_f.y, 3), round(max_f.z, 3)],
        "dracoCompressed": True,
    }
    OUT_META.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")

    # Export Draco-compressed GLB
    bpy.ops.export_scene.gltf(
        filepath=str(OUT_AVATAR),
        export_format="GLB",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=12,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
        export_image_format="WEBP",
        export_image_quality=82,
        export_animations=has_rig,
    )
    print(f"Exported optimized avatar -> {OUT_AVATAR} ({OUT_AVATAR.stat().st_size} bytes)")


def build_well_floor():
    """Creates a concentric architectural plinth & light-pool basin mesh for the bottom of the well."""
    clear_scene()

    # Main dark stone floor disc
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=7.5, depth=0.3, location=(0, 0, -0.15))
    floor_obj = bpy.context.active_object
    floor_obj.name = "WellFloorDisc"
    mat_floor = bpy.data.materials.new("WellBasalt")
    mat_floor.use_nodes = True
    bsdf = mat_floor.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (0.015, 0.018, 0.025, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.62
    bsdf.inputs["Metallic"].default_value = 0.15
    floor_obj.data.materials.append(mat_floor)

    # Prussian blue recessed light-pool ring
    bpy.ops.mesh.primitive_torus_add(
        major_segments=64,
        minor_segments=16,
        major_radius=1.65,
        minor_radius=0.045,
        location=(0, 0, 0.015),
    )
    ring_obj = bpy.context.active_object
    ring_obj.name = "PrussianLightPoolRing"
    mat_ring = bpy.data.materials.new("PrussianGlowRing")
    mat_ring.use_nodes = True
    bsdf_r = mat_ring.node_tree.nodes.get("Principled BSDF")
    bsdf_r.inputs["Base Color"].default_value = (0.05, 0.25, 0.48, 1.0)
    bsdf_r.inputs["Emission Color"].default_value = (0.07, 0.34, 0.66, 1.0)
    bsdf_r.inputs["Emission Strength"].default_value = 2.8
    ring_obj.data.materials.append(mat_ring)

    # Subtle outer architectural trim ring
    bpy.ops.mesh.primitive_torus_add(
        major_segments=72,
        minor_segments=12,
        major_radius=4.6,
        minor_radius=0.03,
        location=(0, 0, 0.01),
    )
    outer_obj = bpy.context.active_object
    outer_obj.name = "OuterBasinRing"
    outer_obj.data.materials.append(mat_ring)

    bpy.ops.export_scene.gltf(
        filepath=str(OUT_FLOOR),
        export_format="GLB",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )
    print(f"Exported well floor -> {OUT_FLOOR} ({OUT_FLOOR.stat().st_size} bytes)")


if __name__ == "__main__":
    prepare_avatar()
    build_well_floor()
