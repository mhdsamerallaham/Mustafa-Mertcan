"""
Blender 5.1 script to prepare Mustafa Mertcan's 3D avatar and bake 4 human-quality,
In-Place NLA animation clips directly into public/assets/mustafa-avatar.glb:
  1. hit_glass  (60 frames @ 30fps) - Athletic stance pounding/breaking the aquarium glass
  2. climb_out  (72 frames @ 30fps) - Pushing shards apart & stepping out into the ocean
  3. victory    (60 frames @ 30fps) - Expressive arms-up victory celebration with fist-pump
  4. look_up    (72 frames @ 30fps) - Relaxed executive stance looking outward & upward

Removes any static AvatarRootAction clip so ONLY the 4 clean clips are exported.
"""
import json
import math
from pathlib import Path

import bpy
from mathutils import Matrix, Quaternion, Vector

ROOT = Path(__file__).resolve().parent.parent
RAW_GLB = ROOT / "raw_assets" / "model.glb"
OUT_AVATAR = ROOT / "public" / "assets" / "mustafa-avatar.glb"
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


def world_rot_to_bone_quat(pose_bone, rotations_deg):
    """
    Converts a list of (world_axis_vec, degrees) rotations in armature space
    (Blender Z-up, avatar faces -Y, +X is avatar left, -X is avatar right)
    into the exact local quaternion for pose_bone.
    """
    r_world = Matrix.Identity(3)
    for axis, deg in rotations_deg:
        if abs(deg) < 1e-4:
            continue
        r_world = Matrix.Rotation(math.radians(deg), 3, Vector(axis).normalized()) @ r_world

    m_rest = pose_bone.bone.matrix_local.to_3x3()
    m_local = m_rest.inverted() @ r_world @ m_rest
    return m_local.to_quaternion()


def set_pose_rot(arm, bone_name, rotations_deg, frame):
    pb = arm.pose.bones.get(bone_name)
    if pb is None:
        return
    pb.rotation_mode = "QUATERNION"
    pb.rotation_quaternion = world_rot_to_bone_quat(pb, rotations_deg)
    pb.keyframe_insert(data_path="rotation_quaternion", frame=frame)


def reset_all_bones(arm):
    for pb in arm.pose.bones:
        pb.rotation_mode = "QUATERNION"
        pb.rotation_quaternion = Quaternion((1.0, 0.0, 0.0, 0.0))
        pb.location = Vector((0.0, 0.0, 0.0))


def set_hands_pose(arm, mode, frame):
    """
    Anatomically verified finger + thumb poses (palm faces -Z in rest pose):
    - Left fingers (+X) curl INTO palm (-Z) around world +Y: (0, 1, 0) x (1, 0, 0) = (0, 0, -1)
    - Right fingers (-X) curl INTO palm (-Z) around world -Y: (0, -1, 0) x (-1, 0, 0) = (0, 0, -1)
    """
    if mode == "fist":
        finger_curls = {"Index": 82.0, "Middle": 86.0, "Ring": 88.0, "Pinky": 90.0}
        thumb_in, thumb_curl = 42.0, 48.0
        spread_scale = 0.0
    elif mode == "victory_fist":
        finger_curls = {"Index": 74.0, "Middle": 78.0, "Ring": 82.0, "Pinky": 85.0}
        thumb_in, thumb_curl = 38.0, 40.0
        spread_scale = 0.0
    elif mode == "push_open":
        finger_curls = {"Index": 18.0, "Middle": 22.0, "Ring": 26.0, "Pinky": 30.0}
        thumb_in, thumb_curl = 10.0, 14.0
        spread_scale = 1.0
    else:  # "relaxed" natural executive hand cascade
        finger_curls = {"Index": 16.0, "Middle": 22.0, "Ring": 28.0, "Pinky": 34.0}
        thumb_in, thumb_curl = 16.0, 12.0
        spread_scale = 0.25

    spread_deg = {"Index": -6.0, "Middle": 0.0, "Ring": 5.0, "Pinky": 11.0}

    for side, curl_axis, z_sign in [("Left", (0, 1, 0), 1.0), ("Right", (0, -1, 0), -1.0)]:
        for finger, base_curl in finger_curls.items():
            s_ang = spread_deg[finger] * spread_scale * z_sign
            for seg, mult in [("1", 0.85), ("2", 1.05), ("3", 0.80)]:
                name = f"{side}Hand{finger}{seg}"
                if arm.pose.bones.get(name) is None:
                    continue
                rots = [(curl_axis, base_curl * mult)]
                if seg == "1" and abs(s_ang) > 0.1:
                    rots.append(((0, 0, 1), s_ang))
                set_pose_rot(arm, name, rots, frame)

        # Thumb opposition & curl across palm
        t1 = f"{side}HandThumb1"
        t2 = f"{side}HandThumb2"
        t3 = f"{side}HandThumb3"
        if arm.pose.bones.get(t1) is not None:
            set_pose_rot(arm, t1, [((0, 0, 1), thumb_in * z_sign), (curl_axis, thumb_curl * 0.45)], frame)
        if arm.pose.bones.get(t2) is not None:
            set_pose_rot(arm, t2, [(curl_axis, thumb_curl * 0.75)], frame)
        if arm.pose.bones.get(t3) is not None:
            set_pose_rot(arm, t3, [(curl_axis, thumb_curl * 0.65)], frame)


def smooth_action_fcurves(action):
    """Set smooth Bezier interpolation on all keyframes for fluid human motion."""
    if hasattr(action, "fcurves"):
        for fc in action.fcurves:
            for kp in fc.keyframe_points:
                kp.interpolation = "BEZIER"
                kp.handle_left_type = "AUTO_CLAMPED"
                kp.handle_right_type = "AUTO_CLAMPED"


def bake_action(arm, name, frame_end, keyframe_fn):
    reset_all_bones(arm)
    action = bpy.data.actions.new(name=name)
    arm.animation_data.action = action
    bpy.context.scene.frame_start = 1
    bpy.context.scene.frame_end = frame_end

    keyframe_fn(arm)
    smooth_action_fcurves(action)

    # Push to NLA track so glTF exporter exports all 4 actions cleanly by name
    track = arm.animation_data.nla_tracks.new()
    track.name = name
    strip = track.strips.new(name=name, start=1, action=action)
    strip.action_frame_start = 1
    strip.action_frame_end = frame_end
    arm.animation_data.action = None
    return action


# ---------------------------------------------------------------------------
# CLIP 1: hit_glass (60 frames @ 30fps) - Human athletic glass-pounding loop
# ---------------------------------------------------------------------------
def build_hit_glass(arm):
    # Armature axes: +X = left, -Y = forward (toward glass), +Z = up
    # Right-hand rule:
    # - Rotate around +X by +deg: pitches forward (-Y goes down, +Z goes forward -Y) -> wait:
    #   (1,0,0) x (0,0,1) = (0,-1,0) => +deg around +X leans torso/head FORWARD toward -Y!
    # - Rotate LeftArm (+X) around +Y by +deg: (0,1,0) x (1,0,0) = (0,0,-1) => arm goes DOWN!
    # - Rotate LeftArm (+X) around +Z by -deg: (0,0,1) x (1,0,0) = (0,+1,0) => -deg swings arm FORWARD (-Y)!
    # - Rotate RightArm (-X) around +Y by -deg: arm goes DOWN!
    # - Rotate RightArm (-X) around +Z by +deg: (0,0,1) x (-1,0,0) = (0,-1,0) => +deg swings arm FORWARD (-Y)!
    # - Rotate UpLeg (-Z) around +X by -deg: (1,0,0) x (0,0,-1) = (0,+1,0) => -deg lifts thigh FORWARD (-Y)!
    # - Rotate Leg (-Z) around +X by +deg: +deg bends knee BACKWARD (+Y)!

    def key_pose(f, right_punch, left_punch):
        # Athletic balanced stance with bent knees & torso twist into each punch
        twist = (right_punch - left_punch) * 18.0
        lean = 10.0 + max(right_punch, left_punch) * 8.0

        set_pose_rot(arm, "Hips", [((0, 0, 1), twist * 0.45), ((1, 0, 0), 5.0)], f)
        set_pose_rot(arm, "Spine", [((1, 0, 0), lean * 0.35), ((0, 0, 1), twist * 0.3)], f)
        set_pose_rot(arm, "Spine1", [((1, 0, 0), lean * 0.35), ((0, 0, 1), twist * 0.35)], f)
        set_pose_rot(arm, "Spine2", [((1, 0, 0), lean * 0.3), ((0, 0, 1), twist * 0.5)], f)
        set_pose_rot(arm, "Neck", [((1, 0, 0), -lean * 0.45), ((0, 0, 1), -twist * 0.5)], f)
        set_pose_rot(arm, "Head", [((1, 0, 0), -lean * 0.45), ((0, 0, 1), -twist * 0.4)], f)

        # Shoulders & Arms: guard pose -> explosive forward punch toward -Y
        # Right arm punches forward when right_punch=1
        r_down = 46.0 - right_punch * 26.0
        r_fwd = 52.0 + right_punch * 36.0
        r_elbow_in = 82.0 - right_punch * 58.0
        set_pose_rot(arm, "RightShoulder", [((0, 0, 1), right_punch * 14.0)], f)
        set_pose_rot(arm, "RightArm", [((0, 1, 0), -r_down), ((0, 0, 1), r_fwd)], f)
        set_pose_rot(arm, "RightForeArm", [((0, 0, 1), r_elbow_in)], f)

        # Left arm punches forward when left_punch=1
        l_down = 46.0 - left_punch * 26.0
        l_fwd = 52.0 + left_punch * 36.0
        l_elbow_in = 82.0 - left_punch * 58.0
        set_pose_rot(arm, "LeftShoulder", [((0, 0, 1), -left_punch * 14.0)], f)
        set_pose_rot(arm, "LeftArm", [((0, 1, 0), l_down), ((0, 0, 1), -l_fwd)], f)
        set_pose_rot(arm, "LeftForeArm", [((0, 0, 1), -l_elbow_in)], f)

        # Planted athletic legs
        set_pose_rot(arm, "LeftUpLeg", [((1, 0, 0), -14.0), ((0, 1, 0), 6.0)], f)
        set_pose_rot(arm, "LeftLeg", [((1, 0, 0), 22.0)], f)
        set_pose_rot(arm, "RightUpLeg", [((1, 0, 0), 8.0), ((0, 1, 0), -6.0)], f)
        set_pose_rot(arm, "RightLeg", [((1, 0, 0), 16.0)], f)

        set_hands_pose(arm, "fist", f)

    key_pose(1, 0.0, 0.0)
    key_pose(10, -0.25, 0.1)   # Right wind-up
    key_pose(18, 1.0, 0.0)     # Right punch impact!
    key_pose(28, 0.1, 0.0)     # Recover
    key_pose(38, 0.1, -0.25)   # Left wind-up
    key_pose(46, 0.0, 1.0)     # Left punch impact!
    key_pose(60, 0.0, 0.0)     # Seamless loop back to start


# ---------------------------------------------------------------------------
# CLIP 2: climb_out (72 frames @ 30fps) - Pushing shards & stepping into ocean
# ---------------------------------------------------------------------------
def build_climb_out(arm):
    def key_pose(f, spread, l_thigh, l_knee, r_thigh, r_knee, l_arm_fwd, r_arm_fwd, lean, twist):
        set_pose_rot(arm, "Hips", [((0, 0, 1), twist * 0.5), ((1, 0, 0), lean * 0.35)], f)
        set_pose_rot(arm, "Spine", [((1, 0, 0), lean * 0.35), ((0, 0, 1), twist * 0.3)], f)
        set_pose_rot(arm, "Spine1", [((1, 0, 0), lean * 0.3), ((0, 0, 1), twist * 0.3)], f)
        set_pose_rot(arm, "Spine2", [((1, 0, 0), lean * 0.25), ((0, 0, 1), twist * 0.4)], f)
        set_pose_rot(arm, "Neck", [((1, 0, 0), -lean * 0.4)], f)
        set_pose_rot(arm, "Head", [((1, 0, 0), -lean * 0.35), ((0, 0, 1), -twist * 0.35)], f)

        # Arms push shattered glass wide open, then transition into natural stepping balance
        l_down = 36.0 + (1.0 - spread) * 28.0
        r_down = 36.0 + (1.0 - spread) * 28.0
        set_pose_rot(arm, "LeftArm", [((0, 1, 0), l_down), ((0, 0, 1), -l_arm_fwd)], f)
        set_pose_rot(arm, "LeftForeArm", [((0, 0, 1), -(28.0 + spread * 24.0))], f)

        set_pose_rot(arm, "RightArm", [((0, 1, 0), -r_down), ((0, 0, 1), r_arm_fwd)], f)
        set_pose_rot(arm, "RightForeArm", [((0, 0, 1), 28.0 + spread * 24.0)], f)

        set_pose_rot(arm, "LeftUpLeg", [((1, 0, 0), -l_thigh)], f)
        set_pose_rot(arm, "LeftLeg", [((1, 0, 0), l_knee)], f)
        set_pose_rot(arm, "RightUpLeg", [((1, 0, 0), -r_thigh)], f)
        set_pose_rot(arm, "RightLeg", [((1, 0, 0), r_knee)], f)

        set_hands_pose(arm, "push_open" if spread > 0.35 else "relaxed", f)

    # Frame 1: Bursting through shattered glass (arms pushing outward)
    key_pose(1,  1.0,  10.0, 22.0, -8.0, 18.0,  68.0,  68.0, 18.0,   0.0)
    # Frame 16: Pushing glass panels wide aside + lifting left knee high over island rim
    key_pose(16, 0.9,  48.0, 68.0, -14.0, 20.0, 18.0,  22.0, 16.0,  10.0)
    # Frame 32: Planting left foot down into the ocean, swinging right arm forward
    key_pose(32, 0.4,  22.0, 24.0, -24.0, 32.0, -14.0, 36.0, 12.0,  -8.0)
    # Frame 50: Lifting right leg forward over edge, left arm forward
    key_pose(50, 0.2, -16.0, 18.0,  42.0, 58.0,  34.0, -12.0, 10.0,  9.0)
    # Frame 72: Confident arrival stance in the open ocean
    key_pose(72, 0.0,   6.0, 10.0,  -4.0, 10.0,  16.0,  16.0,  3.0,  0.0)


# ---------------------------------------------------------------------------
# CLIP 3: victory (60 frames @ 30fps) - Natural triumphant celebration
# ---------------------------------------------------------------------------
def build_victory(arm):
    def key_pose(f, lift, pump, chest_arch):
        set_pose_rot(arm, "Hips", [((1, 0, 0), -2.0)], f)
        set_pose_rot(arm, "Spine", [((1, 0, 0), -chest_arch * 0.35)], f)
        set_pose_rot(arm, "Spine1", [((1, 0, 0), -chest_arch * 0.35)], f)
        set_pose_rot(arm, "Spine2", [((1, 0, 0), -chest_arch * 0.4)], f)
        set_pose_rot(arm, "Neck", [((1, 0, 0), -chest_arch * 0.35)], f)
        set_pose_rot(arm, "Head", [((1, 0, 0), -chest_arch * 0.65)], f)

        # Arms sweep smoothly UP into an expressive natural V-victory (NOT stiff straight sticks)
        # Negative Y rotation on LeftArm raises it above horizontal; +Y on RightArm raises it above horizontal
        arm_raise = -48.0 * lift + pump * 12.0
        arm_fwd = 22.0 + (1.0 - lift) * 20.0
        elbow_bend = 34.0 + pump * 26.0

        set_pose_rot(arm, "LeftShoulder", [((0, 1, 0), -14.0 * lift)], f)
        set_pose_rot(arm, "LeftArm", [((0, 1, 0), arm_raise), ((0, 0, 1), -arm_fwd)], f)
        set_pose_rot(arm, "LeftForeArm", [((0, 0, 1), -elbow_bend)], f)

        set_pose_rot(arm, "RightShoulder", [((0, 1, 0), 14.0 * lift)], f)
        set_pose_rot(arm, "RightArm", [((0, 1, 0), -arm_raise), ((0, 0, 1), arm_fwd)], f)
        set_pose_rot(arm, "RightForeArm", [((0, 0, 1), elbow_bend)], f)

        # Grounded proud stance with subtle celebratory knee spring
        knee = 8.0 + abs(pump) * 6.0
        set_pose_rot(arm, "LeftUpLeg", [((1, 0, 0), -6.0), ((0, 1, 0), 5.0)], f)
        set_pose_rot(arm, "LeftLeg", [((1, 0, 0), knee)], f)
        set_pose_rot(arm, "RightUpLeg", [((1, 0, 0), 4.0), ((0, 1, 0), -5.0)], f)
        set_pose_rot(arm, "RightLeg", [((1, 0, 0), knee)], f)

        set_hands_pose(arm, "victory_fist" if lift > 0.5 else "relaxed", f)

    key_pose(1,  0.15, 0.0,  2.0)   # Rising from arrival
    key_pose(16, 1.0,  0.0, 12.0)   # Full open victory arms high!
    key_pose(28, 0.88, 1.0, 10.0)   # Energetic fist-pump downbeat
    key_pose(40, 1.0, -0.2, 13.0)   # Thrust back up proud!
    key_pose(60, 0.92, 0.0, 11.0)   # Poised triumphant hold


# ---------------------------------------------------------------------------
# CLIP 4: look_up (72 frames @ 30fps) - Natural relaxed executive gaze outward & upward
# ---------------------------------------------------------------------------
def build_look_up(arm):
    def key_pose(f, head_yaw, head_up, breath):
        set_pose_rot(arm, "Hips", [((0, 0, 1), head_yaw * 0.15)], f)
        set_pose_rot(arm, "Spine", [((1, 0, 0), -2.0 - breath * 1.5)], f)
        set_pose_rot(arm, "Spine1", [((1, 0, 0), -2.0 - breath * 1.5)], f)
        set_pose_rot(arm, "Spine2", [((1, 0, 0), -3.0 - breath * 2.0), ((0, 0, 1), head_yaw * 0.2)], f)
        set_pose_rot(arm, "Neck", [((1, 0, 0), -head_up * 0.4), ((0, 0, 1), head_yaw * 0.35)], f)
        set_pose_rot(arm, "Head", [((1, 0, 0), -head_up * 0.65), ((0, 0, 1), head_yaw * 0.55)], f)

        # Natural relaxed arms hanging comfortably by his sides (NO T-pose!)
        l_down = 74.0 - breath * 2.0
        r_down = 74.0 - breath * 2.0
        set_pose_rot(arm, "LeftShoulder", [((0, 1, 0), 6.0)], f)
        set_pose_rot(arm, "LeftArm", [((0, 1, 0), l_down), ((0, 0, 1), -8.0)], f)
        set_pose_rot(arm, "LeftForeArm", [((1, 0, 0), -16.0), ((0, 0, 1), -12.0)], f)

        set_pose_rot(arm, "RightShoulder", [((0, 1, 0), -6.0)], f)
        set_pose_rot(arm, "RightArm", [((0, 1, 0), -r_down), ((0, 0, 1), 8.0)], f)
        set_pose_rot(arm, "RightForeArm", [((1, 0, 0), -16.0), ((0, 0, 1), 12.0)], f)

        # Relaxed natural standing legs
        set_pose_rot(arm, "LeftUpLeg", [((1, 0, 0), -3.0), ((0, 1, 0), 3.0)], f)
        set_pose_rot(arm, "LeftLeg", [((1, 0, 0), 5.0)], f)
        set_pose_rot(arm, "RightUpLeg", [((1, 0, 0), 2.0), ((0, 1, 0), -3.0)], f)
        set_pose_rot(arm, "RightLeg", [((1, 0, 0), 4.0)], f)

        set_hands_pose(arm, "relaxed", f)

    key_pose(1,   0.0, 16.0, 0.0)
    key_pose(20, 18.0, 22.0, 1.0)
    key_pose(42, -16.0, 20.0, 0.2)
    key_pose(58,  8.0, 18.0, 0.9)
    key_pose(72,  0.0, 16.0, 0.0)


def main():
    clear_scene()
    bpy.context.scene.render.fps = 30
    bpy.ops.import_scene.gltf(filepath=str(RAW_GLB))

    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    armatures = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"]
    if not armatures:
        raise RuntimeError("No armature found in raw_assets/model.glb")
    arm = armatures[0]

    # Remove any imported/static actions (including AvatarRootAction)
    for act in list(bpy.data.actions):
        bpy.data.actions.remove(act)

    # Normalize scale & pivot cleanly at feet without breaking skinning
    root_empty = bpy.data.objects.new("AvatarRoot", None)
    bpy.context.scene.collection.objects.link(root_empty)
    top_level = [o for o in bpy.context.scene.objects if o.parent is None and o != root_empty]
    for obj in top_level:
        obj.parent = root_empty

    bpy.context.view_layer.update()
    min_v, max_v = compute_world_bbox(meshes)
    height = max((max_v - min_v).z, 0.001)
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

    # Tune PBR materials for ocean & Prussian blue lighting
    mat_count = 0
    for mat in bpy.data.materials:
        if not mat.use_nodes or not mat.node_tree:
            continue
        for node in mat.node_tree.nodes:
            if node.type == "BSDF_PRINCIPLED":
                mat_count += 1
                rough_inp = node.inputs.get("Roughness")
                if rough_inp and not rough_inp.is_linked:
                    rough_inp.default_value = max(0.45, min(0.78, rough_inp.default_value))
                spec_inp = node.inputs.get("Specular IOR Level")
                if spec_inp and not spec_inp.is_linked:
                    spec_inp.default_value = 0.35

    # Ensure animation_data exists on armature
    if arm.animation_data is None:
        arm.animation_data_create()

    # Bake the 4 real human-quality animation clips as NLA tracks
    bake_action(arm, "hit_glass", 60, build_hit_glass)
    bake_action(arm, "climb_out", 72, build_climb_out)
    bake_action(arm, "victory", 60, build_victory)
    bake_action(arm, "look_up", 72, build_look_up)

    # Export Draco-compressed GLB with all 4 NLA clips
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
        export_animations=True,
        export_animation_mode="NLA_TRACKS",
    )

    min_f, max_f = compute_world_bbox(meshes)
    meta = {
        "source": RAW_GLB.name,
        "meshCount": len(meshes),
        "armatureCount": len(armatures),
        "hasRig": True,
        "clips": ["hit_glass", "climb_out", "victory", "look_up"],
        "bones": [b.name for b in arm.pose.bones][:30],
        "materialCount": mat_count,
        "normalizedHeight": round(max_f.z - min_f.z, 3),
        "dracoCompressed": True,
    }
    OUT_META.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Exported animated avatar with 4 clips -> {OUT_AVATAR} ({OUT_AVATAR.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
