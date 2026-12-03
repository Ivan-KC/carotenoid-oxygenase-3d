from pathlib import Path
from math import sqrt

sdf = Path("public/models/beta-carotene.sdf").read_text().splitlines()
pdb = Path("public/models/2BIW_clean.pdb").read_text().splitlines()

atom_count = int(sdf[3][:3])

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

for shift_y in [-0.50, -0.75, -1.00]:

    pairs = []

    for ci, cx, cy, cz in carotene:
        cy += shift_y

        for name, resname, residue, px, py, pz in protein:
            d = sqrt(
                (cx - px)**2 +
                (cy - py)**2 +
                (cz - pz)**2
            )

            if d < 3.5:
                pairs.append((
                    d, ci, name, resname, residue,
                    (cx, cy, cz),
                    (px, py, pz)
                ))

    pairs.sort()

    print(f"\n{'=' * 65}")
    print(f"DESPLAZAMIENTO Y = {shift_y:+.2f} Å")
    print(f"Contactos menores a 3.5 Å: {len(pairs)}")
    print(f"Distancia mínima: {pairs[0][0]:.3f} Å")

    for d, ci, name, resname, residue, cpos, ppos in pairs[:15]:
        print(
            f"C{ci:02d} - {resname} {residue} {name}: "
            f"{d:.3f} Å"
        )

