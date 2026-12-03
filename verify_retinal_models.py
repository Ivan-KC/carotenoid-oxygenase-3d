from pathlib import Path

FILES = [
    "public/models/retinal-left.sdf",
    "public/models/retinal-right.sdf",
]

for filename in FILES:
    lines = Path(filename).read_text().splitlines()

    atom_count = int(lines[3][0:3])
    bond_count = int(lines[3][3:6])

    atom_lines = lines[4:4 + atom_count]
    bond_lines = lines[4 + atom_count:4 + atom_count + bond_count]

    elements = [
        line[31:34].strip()
        for line in atom_lines
    ]

    bonds = [
        (
            int(line[0:3]),
            int(line[3:6]),
            int(line[6:9]),
        )
        for line in bond_lines
    ]

    carbon_count = elements.count("C")
    hydrogen_count = elements.count("H")
    oxygen_count = elements.count("O")

    carbonyl_bonds = [
        (a, b, order)
        for a, b, order in bonds
        if order == 2
        and {elements[a - 1], elements[b - 1]} == {"C", "O"}
    ]

    print(f"\n===== {filename} =====")
    print(f"Átomos: {atom_count}")
    print(f"Enlaces: {bond_count}")
    print(f"Carbonos: {carbon_count}")
    print(f"Hidrógenos: {hydrogen_count}")
    print(f"Oxígenos: {oxygen_count}")
    print(f"Enlaces dobles C=O: {carbonyl_bonds}")

    valid = (
        atom_count == 49
        and carbon_count == 20
        and hydrogen_count == 28
        and oxygen_count == 1
        and len(carbonyl_bonds) == 1
        and len(bonds) == 49
    )

    print("RESULTADO:", "CORRECTO" if valid else "REVISAR")