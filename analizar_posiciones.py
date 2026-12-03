from pathlib import Path
from math import sqrt

sdf = Path("public/models/beta-carotene.sdf").read_text().splitlines()
pdb = Path("public/models/2BIW_clean.pdb").read_text().splitlines()

atom_count = int(sdf[3][:3])

# Coordenadas iniciales del beta-caroteno.
carotene = []

for line in sdf[4:4 + atom_count]:
    if line[31:34].strip() != "C":
        continue

    carotene.append((
        float(line[0:10]) + 18.334,
        float(line[10:20]) - 4.911,
        float(line[20:30]) + 88.168
    ))

# Átomos pesados de la proteína, cadena A.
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

print("===== EXPLORACIÓN DE TRASLACIONES EN Y =====")
print("Desplazamiento | Mínima | <2.5 Å | <3.0 Å | <3.5 Å")

results = []

for shift_y in [i * 0.25 for i in range(-20, 21)]:
    distances = []

    for cx, cy, cz in carotene:
        cy += shift_y

        for px, py, pz in protein:
            d = sqrt(
                (cx - px) ** 2 +
                (cy - py) ** 2 +
                (cz - pz) ** 2
            )
            distances.append(d)

    minimum = min(distances)
    c25 = sum(d < 2.5 for d in distances)
    c30 = sum(d < 3.0 for d in distances)
    c35 = sum(d < 3.5 for d in distances)

    results.append((c25, c30, c35, minimum, shift_y))

    print(
        f"{shift_y:+7.2f} Å      | "
        f"{minimum:5.2f} | "
        f"{c25:6d} | "
        f"{c30:6d} | "
        f"{c35:6d}"
    )

print("\n===== MEJORES CANDIDATAS =====")

results.sort(key=lambda r: (r[0], r[1], r[2], -r[3], abs(r[4])))

for c25, c30, c35, minimum, shift_y in results[:10]:
    print(
        f"Y {shift_y:+.2f} Å | "
        f"mínima {minimum:.3f} Å | "
        f"<2.5: {c25} | <3.0: {c30} | <3.5: {c35}"
    )
