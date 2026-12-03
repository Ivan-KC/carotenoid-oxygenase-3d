from pathlib import Path
from collections import defaultdict, deque
import math

INPUT = Path("public/models/beta-carotene.sdf")
OUTPUT_DIR = Path("public/models")

CENTRAL_BOND = {39, 40}

# --------------------------------------------------
# Lectura del SDF original
# --------------------------------------------------

lines = INPUT.read_text().splitlines()

atom_count = int(lines[3][0:3])
bond_count = int(lines[3][3:6])

atom_lines = lines[4:4 + atom_count]
bond_lines = lines[4 + atom_count:4 + atom_count + bond_count]

atoms = {}

for atom_id, line in enumerate(atom_lines, start=1):
    atoms[atom_id] = {
        "x": float(line[0:10]),
        "y": float(line[10:20]),
        "z": float(line[20:30]),
        "element": line[31:34].strip(),
    }

bonds = []

graph = defaultdict(list)

for line in bond_lines:
    a = int(line[0:3])
    b = int(line[3:6])
    bond_type = int(line[6:9])

    bonds.append((a, b, bond_type, line[9:]))

    if {a, b} == CENTRAL_BOND:
        continue

    graph[a].append(b)
    graph[b].append(a)


# --------------------------------------------------
# Separación de los dos componentes
# --------------------------------------------------

def get_component(start):
    visited = {start}
    queue = deque([start])

    while queue:
        current = queue.popleft()

        for neighbor in graph[current]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return sorted(visited)


components = [
    get_component(39),
    get_component(40),
]

if len(components) != 2 or set(components[0]) & set(components[1]):
    raise RuntimeError("No se pudieron separar correctamente las dos mitades.")

if set(components[0]) | set(components[1]) != set(atoms):
    raise RuntimeError("La separación dejó átomos sin asignar.")


# --------------------------------------------------
# Cálculo de la posición del oxígeno del aldehído
# --------------------------------------------------

def normalize(vector):
    length = math.sqrt(sum(value * value for value in vector))

    if length == 0:
        raise ValueError("No se puede normalizar un vector nulo.")

    return tuple(value / length for value in vector)


def subtract(a, b):
    return tuple(a[i] - b[i] for i in range(3))


def calculate_oxygen_position(carbon_id, component):
    carbon = atoms[carbon_id]

    # Buscar los vecinos del carbono central dentro de su mitad.
    neighbors = [
        neighbor
        for neighbor in graph[carbon_id]
        if neighbor in component
    ]

    carbon_neighbors = [
        neighbor for neighbor in neighbors
        if atoms[neighbor]["element"] == "C"
    ]

    hydrogen_neighbors = [
        neighbor for neighbor in neighbors
        if atoms[neighbor]["element"] == "H"
    ]

    if len(carbon_neighbors) != 1 or len(hydrogen_neighbors) != 1:
        raise RuntimeError(
            f"Conectividad inesperada alrededor del carbono {carbon_id}: "
            f"{neighbors}"
        )

    carbon_neighbor = atoms[carbon_neighbors[0]]
    hydrogen_neighbor = atoms[hydrogen_neighbors[0]]

    position = (carbon["x"], carbon["y"], carbon["z"])

    vector_carbon = normalize(
        subtract(
            (
                carbon_neighbor["x"],
                carbon_neighbor["y"],
                carbon_neighbor["z"],
            ),
            position,
        )
    )

    vector_hydrogen = normalize(
        subtract(
            (
                hydrogen_neighbor["x"],
                hydrogen_neighbor["y"],
                hydrogen_neighbor["z"],
            ),
            position,
        )
    )

    # El oxígeno queda aproximadamente opuesto a los otros dos enlaces.
    direction = normalize(tuple(
        -(vector_carbon[i] + vector_hydrogen[i])
        for i in range(3)
    ))

    bond_length = 1.23  # Å, longitud aproximada de un enlace C=O

    return tuple(
        position[i] + bond_length * direction[i]
        for i in range(3)
    )


# --------------------------------------------------
# Escritura de cada modelo SDF
# --------------------------------------------------

def write_retinal(component, central_carbon, filename):
    oxygen_position = calculate_oxygen_position(
        central_carbon,
        component,
    )

    # Mapa entre los IDs originales y los nuevos IDs del SDF.
    atom_mapping = {
        old_id: new_id
        for new_id, old_id in enumerate(component, start=1)
    }

    oxygen_id = len(component) + 1

    output_atoms = []

    for old_id in component:
        atom = atoms[old_id]

        output_atoms.append(
            f"{atom['x']:10.4f}"
            f"{atom['y']:10.4f}"
            f"{atom['z']:10.4f}"
            f" {atom['element']:<3s}"
            f" 0  0  0  0  0  0  0  0  0  0  0  0"
        )

    ox, oy, oz = oxygen_position

    output_atoms.append(
        f"{ox:10.4f}"
        f"{oy:10.4f}"
        f"{oz:10.4f}"
        f" {'O':<3s}"
        f" 0  0  0  0  0  0  0  0  0  0  0  0"
    )

    output_bonds = []

    for a, b, bond_type, properties in bonds:
        if {a, b} == CENTRAL_BOND:
            continue

        if a not in atom_mapping or b not in atom_mapping:
            continue

        new_a = atom_mapping[a]
        new_b = atom_mapping[b]

        output_bonds.append(
            f"{new_a:3d}{new_b:3d}{bond_type:3d}{properties}"
        )

    # Nuevo enlace doble entre el carbono central y el oxígeno.
    new_carbon_id = atom_mapping[central_carbon]

    output_bonds.append(
        f"{new_carbon_id:3d}{oxygen_id:3d}{2:3d}"
        "  0  0  0  0"
    )

    header = [
        filename,
        "Generated from beta-carotene central cleavage",
        "",
        f"{len(output_atoms):3d}{len(output_bonds):3d}"
        "  0  0  0  0  0  0  0  0999 V2000",
    ]

    output = header + output_atoms + output_bonds + ["M  END", "$$$$"]

    path = OUTPUT_DIR / filename
    path.write_text("\n".join(output) + "\n")

    carbon_count = sum(
        atoms[atom_id]["element"] == "C"
        for atom_id in component
    )

    hydrogen_count = sum(
        atoms[atom_id]["element"] == "H"
        for atom_id in component
    )

    print(f"\n===== {filename} =====")
    print(f"Carbonos: {carbon_count}")
    print(f"Hidrógenos: {hydrogen_count}")
    print("Oxígenos: 1")
    print(f"Átomos totales: {len(output_atoms)}")
    print(f"Enlaces totales: {len(output_bonds)}")
    print(f"Carbono del aldehído: {new_carbon_id}")
    print(f"Oxígeno: {oxygen_id}")
    print(f"Posición O: ({ox:.4f}, {oy:.4f}, {oz:.4f}) Å")
    print(f"Archivo generado: {path}")


# --------------------------------------------------
# Generación
# --------------------------------------------------

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

write_retinal(
    components[0],
    39,
    "retinal-left.sdf",
)

write_retinal(
    components[1],
    40,
    "retinal-right.sdf",
)

print("\nGeneración finalizada.")