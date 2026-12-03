from pathlib import Path
from math import sqrt, radians, sin, cos

sdf = Path("public/models/beta-carotene.sdf").read_text().splitlines()
pdb = Path("public/models/2BIW_clean.pdb").read_text().splitlines()

atom_count = int(sdf[3][:3])
center = (18.334, -4.911, 88.168)

carotene = []

for i, line in enumerate(sdf[4:4 + atom_count]):
    if line[31:34].strip() != "C":
        continue

    carotene.append((
        i + 1,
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
        line[12:16].strip(),
        line[17:20].strip(),
        line[22:26].strip(),
        float(line[30:38]),
        float(line[38:46]),
        float(line[46:54])
    ))

def rotate(point, angle_y, angle_z):
    x, y, z = point

    x -= center[0]
    y -= center[1]
    z -= center[2]

    ay = radians(angle_y)
    az = radians(angle_z)

    x, z = (
        x * cos(ay) + z * sin(ay),
        -x * sin(ay) + z * cos(ay)
    )

    x, y = (
        x * cos(az) - y * sin(az),
        x * sin(az) + y * cos(az)
    )

    return (
        x + center[0],
        y + center[1],
        z + center[2]
    )

candidates = [
    ("A", 5, 0, -0.50),
    ("B", 5, 0, -0.25),
    ("C", 10, -5, -0.50),
]

for label, ay, az, sy in candidates:
    pairs = []

    for ci, x, y, z in carotene:
        x, y, z = rotate((x, y, z), ay, az)
        y += sy

        for name, resname, residue, px, py, pz in protein:
            d = sqrt(
                (x - px)**2 +
                (y - py)**2 +
                (z - pz)**2
            )

            if d < 3.5:
                pairs.append((
                    d, ci, name, resname, residue
                ))

    pairs.sort()

    print("\n" + "=" * 60)
    print(f"CANDIDATA {label}")
    print(f"RotY={ay}°, RotZ={az}°, ShiftY={sy:+.2f} Å")
    print(f"Contactos: {len(pairs)}")
    print(f"Distancia mínima: {pairs[0][0]:.3f} Å")

    for d, ci, name, resname, residue in pairs[:20]:
        print(
            f"Caroteno C{ci:02d} - "
            f"{resname} {residue} {name}: {d:.3f} Å"
        )
