from pathlib import Path
from math import sqrt, radians, sin, cos

sdf = Path("public/models/beta-carotene.sdf").read_text().splitlines()
pdb = Path("public/models/2BIW_clean.pdb").read_text().splitlines()

center = (18.334, -4.911, 88.168)

# Radios de Van der Waals aproximados (Å).
radii = {
    "H": 1.20,
    "C": 1.70,
    "N": 1.55,
    "O": 1.52,
    "S": 1.80,
    "FE": 1.80,
}

atom_count = int(sdf[3][:3])
carotene = []

for i, line in enumerate(sdf[4:4 + atom_count]):
    element = line[31:34].strip().upper()

    carotene.append((
        i + 1,
        element,
        float(line[0:10]) + 18.334,
        float(line[10:20]) - 4.911,
        float(line[20:30]) + 88.168
    ))

protein = []

for line in pdb:
    if not line.startswith("ATOM  ") or line[21] != "A":
        continue

    element = line[76:78].strip().upper()

    if element in ("H", "D"):
        continue

    protein.append((
        line[12:16].strip(),
        line[17:20].strip(),
        line[22:26].strip(),
        element,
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

# Candidata A.
angle_y = 5
angle_z = 0
shift_y = -0.50

clashes = []
contacts = []

for ci, ce, x, y, z in carotene:
    x, y, z = rotate((x, y, z), angle_y, angle_z)
    y += shift_y

    for name, resname, residue, pe, px, py, pz in protein:
        d = sqrt(
            (x - px)**2 +
            (y - py)**2 +
            (z - pz)**2
        )

        limit = radii[ce] + radii.get(pe, 1.70)
        overlap = limit - d

        if d < 3.5:
            contacts.append((d, ci, ce, name, resname, residue))

        if overlap > 0:
            clashes.append((
                overlap, d, ci, ce,
                name, resname, residue, pe
            ))

clashes.sort(reverse=True)
contacts.sort()

print("===== CANDIDATA A: VALIDACIÓN =====")
print(f"Átomos del ligando: {len(carotene)}")
print(f"Átomos pesados de proteína: {len(protein)}")
print(f"Contactos menores a 3.5 Å: {len(contacts)}")
print(f"Superposiciones de radios: {len(clashes)}")

print("\n===== MAYORES SUPERPOSICIONES =====")

for overlap, d, ci, ce, name, resname, residue, pe in clashes[:25]:
    print(
        f"Caroteno {ce}{ci:02d} - "
        f"{resname} {residue} {name} ({pe}): "
        f"distancia={d:.3f} Å | "
        f"superposición={overlap:.3f} Å"
    )

print("\n===== CONTACTOS MÁS CERCANOS =====")

for d, ci, ce, name, resname, residue in contacts[:20]:
    print(
        f"Caroteno {ce}{ci:02d} - "
        f"{resname} {residue} {name}: {d:.3f} Å"
    )
