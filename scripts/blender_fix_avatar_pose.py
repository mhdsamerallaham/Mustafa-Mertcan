"""
Re-prepares Mustafa Mertcan's 3D avatar in Blender 5.1:
- Converts T-pose into a natural relaxed standing pose (arms down at sides, slight elbow bend)
- Bakes a smooth looping 'StandAndLook' animation (breathing, subtle weight shift,
  head & torso naturally scanning around at the surrounding screens)
- Centers feet at exact world origin (0, 0, 0) so the avatar stands dead-center on the floor shadow
- Exports Draco-compressed public/assets/mustafa-avatar.glb
"""
import math
from pathlib import Path
import bpy
from mathutils import Vector, Euler

ROOT = Path(__file__).resolve().parent.parent
RAW_GLB = ROOT / "raw_assets" / "model.glb"
OUT_AVATAR = ROOT / "public" / "assets" / "mustafa-avatar.glb"


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def compute_world_bbox(objects):
    min_v = Vector((float("inf"), float("inf"), float("inf")))
    max_v = Vector((float("-inf"), float("-inf"), float("-inf")))
    for obj in objects:
        if obj.type != "MESH":
            continue
        for corner in obj.bound_box:
            wc = obj.matrix_world @ Vector(corner)
            min_v.x = min(min_v.x, wc.x)
            min_v.y = min(min_v.y, wc.y)
            min_v.z = min(min_v.z, wc.z)
            max_v.x = max(max_v.x, wc.x)
            max_v.y = max(max_v.y, wc.y)
            max_v.z = max(max_v.z, wc.z)
    return min_v, max_v


def set_bone_world_direction(arm_obj, pbone, target_world_dir):
    """Rotates a pose bone so its local +Y axis aligns with target_world_dir (in armature space)."""
    bone_dir = (arm_obj.matrix_world.to_3x3() @ pbone.y_axis).normalized()
    target = target_world_dir.normalized()
    rot_diff = bone_dir.rotation_difference(target)
    # Apply delta in world space then convert to pose matrix
    mat_world = arm_obj.matrix_world @ pbone.matrix
    rot_mat = rot_diff.to_matrix().to_4x4()
    new_world = mat_world.copy()
    loc = new_world.to_translation()
    new_world.translation = (0, 0, 0)
    new_world = rot_mat @ new_world
    new_world.translation = loc
    pbone.matrix = arm_obj.matrix_world.inverted() @ new_world
    bpy.context.view_layer.update()


def main():
    clear_scene()
    bpy.ops.import_scene.gltf(filepath=str(RAW_GLB))

    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    armatures = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"]

    # Normalize scale and center feet at exact (0, 0, 0)
    root_empty = bpy.data.objects.new("AvatarRoot", None)
    bpy.context.scene.collection.objects.link(root_empty)
    for obj in [o for o in bpy.context.scene.objects if o.parent is None and o != root_empty]:
        obj.parent = root_empty

    bpy.context.view_layer.update()
    min_v, max_v = compute_world_bbox(meshes)
    height = max(max_v.z - min_v.z, 0.001)
    scale_factor = 1.78 / height
    root_empty.scale = (scale_factor, scale_factor, scale_factor)
    bpy.context.view_layer.update()

    min_v2, max_v2 = compute_world_bbox(meshes)
    root_empty.location = (
        -(min_v2.x + max_v2.x) * 0.5,
        -(min_v2.y + max_v2.y) * 0.5,
        -min_v2.z,
    )
    bpy.context.view_layer.update()

    # Tune PBR materials for crisp readability under Prussian blue + key lighting
    for mat in bpy.data.materials:
        if not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == "BSDF_PRINCIPLED":
                rough_inp = node.inputs.get("Roughness")
                if rough_inp and not rough_inp.is_linked:
                    rough_inp.default_value = max(0.45, min(0.75, rough_inp.default_value))

    if armatures:
        arm = armatures[0]
        bpy.context.view_layer.objects.active = arm
        bpy.ops.object.mode_set(mode="POSE")

        # Lower arms from T-pose into natural relaxed standing posture (using world-space direction!)
        pb = arm.pose.bones
        if "LeftArm" in pb:
            set_bone_world_direction(arm, pb["LeftArm"], Vector((0.20, -0.05, -0.98)))
        if "RightArm" in pb:
            set_bone_world_direction(arm, pb["RightArm"], Vector((-0.20, -0.05, -0.98)))
        if "LeftForeArm" in pb:
            set_bone_world_direction(arm, pb["LeftForeArm"], Vector((0.10, -0.22, -0.97)))
        if "RightForeArm" in pb:
            set_bone_world_direction(arm, pb["RightForeArm"], Vector((-0.10, -0.22, -0.97)))

        # Capture relaxed arm quaternions so they stay locked across all keyframes
        arm_bones = [b for b in ["LeftArm", "RightArm", "LeftForeArm", "RightForeArm"] if b in pb]

        # Bake a smooth 180-frame (6 second @ 30fps) looping StandAndLook animation
        bpy.context.scene.frame_start = 1
        bpy.context.scene.frame_end = 180
        bpy.context.scene.render.fps = 30

        head = pb.get("Head")
        neck = pb.get("Neck")
        spine1 = pb.get("Spine1")
        spine2 = pb.get("Spine2")

        for b in [head, neck, spine1, spine2]:
            if b:
                b.rotation_mode = "XYZ"

        keyframes = [
            # (frame, head_yaw, head_pitch, spine_yaw, breathe)
            (1,   0.00,  0.18,  0.00,  0.00),
            (30,  0.38,  0.24,  0.14,  0.025),
            (60,  0.52,  0.14,  0.18,  0.00),
            (90,  0.00,  0.28,  0.00,  0.025),
            (120, -0.44, 0.22, -0.15,  0.00),
            (150, -0.32, 0.14, -0.10,  0.025),
            (180, 0.00,  0.18,  0.00,  0.00),
        ]

        for frame, hyaw, hpitch, syaw, br in keyframes:
            bpy.context.scene.frame_set(frame)
            for name in arm_bones:
                pb[name].keyframe_insert(data_path="rotation_quaternion", frame=frame)
            if head:
                head.rotation_euler = (-hpitch, hyaw, 0.0)
                head.keyframe_insert(data_path="rotation_euler", frame=frame)
            if neck:
                neck.rotation_euler = (-hpitch * 0.45, hyaw * 0.4, 0.0)
                neck.keyframe_insert(data_path="rotation_euler", frame=frame)
            if spine2:
                spine2.rotation_euler = (br, syaw, 0.0)
                spine2.keyframe_insert(data_path="rotation_euler", frame=frame)
            if spine1:
                spine1.rotation_euler = (br * 0.6, syaw * 0.4, 0.0)
                spine1.keyframe_insert(data_path="rotation_euler", frame=frame)

        bpy.ops.object.mode_set(mode="OBJECT")

    bpy.ops.export_scene.gltf(
        filepath=str(OUT_AVATAR),
        export_format="GLB",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_image_format="WEBP",
        export_image_quality=82,
        export_animations=True,
    )
    print(f"Re-exported natural-pose animated avatar -> {OUT_AVATAR} ({OUT_AVATAR.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
