from pathlib import Path
from collections import defaultdict, deque

sdf_path = Path("public/models/beta-carotene.sdf")

lines = sdf_path.read_text().splitlines()

atom_count = int(lines[3][0:3])
bond_count = int(lines[3][3:6])

atoms = lines[4:4 + atom_count]
bonds = lines[4 + atom_count:4 + atom_count + bond_count]

# Construimos el grafo molecular.
graph = defaultdict(list)

for line in bonds:
    atom_a = int(line[0:3])
    atom_b = int(line[3:6])

    # Excluimos el enlace central 39-40.
    if {atom_a, atom_b} == {39, 40}:
        continue

    graph[atom_a].append(atom_b)
    graph[atom_b].append(atom_a)

# Buscamos los componentes conexos.
visited = set()
components = []

for atom_id in range(1, atom_count + 1):
    if atom_id in visited:
        continue

    component = []
    queue = deque([atom_id])
    visited.add(atom_id)

    while queue:
        current = queue.popleft()
        component.append(current)

        for neighbor in graph[current]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    components.append(sorted(component))

# Mostramos resultados.
for index, component in enumerate(components, start=1):
    carbon_count = sum(
        atoms[atom_id - 1][31:34].strip() == "C"
        for atom_id in component
    )

    hydrogen_count = sum(
        atoms[atom_id - 1][31:34].strip() == "H"
        for atom_id in component
    )

    print(f"\nMITAD {index}")
    print(f"Cantidad de átomos: {len(component)}")
    print(f"Carbonos: {carbon_count}")
    print(f"Hidrógenos: {hydrogen_count}")
    print(f"Átomos: {component}")

print("\nTOTAL DE COMPONENTES:", len(components))