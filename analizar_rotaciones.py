from pathlib import Path
from math import sqrt, radians, sin, cos

sdf = Path("public/models/beta-carotene.sdf").read_text().splitlines()
pdb = Path("public/models/2BIW_clean.pdb").read_text().splitlines()

atom_count = int(sdf[3][:3])

# Centro de referencia utilizado en los análisis anteriores.
center = (18.334, -4.911, 88.168)

carotene = []

for line in sdf[4:4 + atom_count]:
    if line[31:34].strip() != "C":
        continue

    carotene.append((
        float(line[0:10]) + 18.334,
        float(line[10:20]) - 4.911,
        float(line[20:30]) + 88.168
    ))

protein = []

for line in pdb:
    if not line.startswith("ATOM  ") or line[21] != "A":
        continue

    if line[76:78].strip().upper() in ("H", "D"):
        continue

    protein.append((
        float(line[30:38]),
        float(line[38:46]),
        float(line[46:54])
    ))

def rotate(point, angle_y, angle_z):
    x, y, z = point

    # Coordenadas relativas al centro.
    x -= center[0]
    y -= center[1]
    z -= center[2]

    ay = radians(angle_y)
    az = radians(angle_z)

    # Rotación alrededor de Y.
    x, z = (
        x * cos(ay) + z * sin(ay),
        -x * sin(ay) + z * cos(ay)
    )

    # Rotación alrededor de Z.
    x, y = (
        x * cos(az) - y * sin(az),
        x * sin(az) + y * cos(az)
    )

    return (
        x + center[0],
        y + center[1],
        z + center[2]
    )

results = []

for angle_y in range(-15, 16, 5):
    for angle_z in range(-15, 16, 5):
        for shift_y in [-1.00, -0.75, -0.50, -0.25, 0.00]:

            distances = []

            for point in carotene:
                cx, cy, cz = rotate(point, angle_y, angle_z)
                cy += shift_y

                for px, py, pz in protein:
                    d = sqrt(
                        (cx - px)**2 +
                        (cy - py)**2 +
                        (cz - pz)**2
                    )

                    distances.append(d)

            results.append((
                sum(d < 2.5 for d in distances),
                sum(d < 3.0 for d in distances),
                sum(d < 3.5 for d in distances),
                min(distances),
                angle_y,
                angle_z,
                shift_y
            ))

results.sort(
    key=lambda r: (r[0], r[1], -r[3], r[2])
)

print("===== MEJORES COMBINACIONES =====")
print("RotY | RotZ | ShiftY | Mínima | <2.5 | <3.0 | <3.5")

for c25, c30, c35, minimum, ay, az, sy in results[:20]:
    print(
        f"{ay:+4d}° | {az:+4d}° | {sy:+6.2f} | "
        f"{minimum:6.3f} | {c25:4d} | {c30:4d} | {c35:4d}"
    )
