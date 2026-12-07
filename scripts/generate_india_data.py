
import pandas as pd
import json
from pathlib import Path

# Get scripts folder path
scripts_dir = Path(__file__).resolve().parent

# Get project root folder
base = scripts_dir.parent

# Read parquet file
df = pd.read_parquet(
    scripts_dir / "lgd_villages.parquet"
)

# Required columns
columns = [
    "state_name",
    "district_name",
    "subdistrict_name",
    "village_name"
]

df = df[columns].dropna().drop_duplicates()

data = {}

# Create location hierarchy
for state, district, tehsil, village in df.itertuples(
    index=False, name=None
):
    data.setdefault(state, {}) \
        .setdefault(district, {}) \
        .setdefault(tehsil, []) \
        .append(village)

# Create output folder
output = base / "public" / "locations"

output.mkdir(parents=True, exist_ok=True)

states = []

# Generate state-wise JSON files
for index, state in enumerate(sorted(data)):

    filename = f"state_{index}.json"

    states.append({
        "name": state,
        "file": filename
    })

    with open(
        output / filename,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            data[state],
            file,
            ensure_ascii=False
        )

# Generate states list
with open(
    output / "states.json",
    "w",
    encoding="utf-8"
) as file:

    json.dump(states, file, ensure_ascii=False)

print("India location data generated successfully!")
print("Total States:", len(states))
