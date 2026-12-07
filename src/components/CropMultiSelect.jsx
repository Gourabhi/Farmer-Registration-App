
import { useState } from "react";

export default function CropMultiSelect({
  options = [],
  value = [],
  onChange,
  disabled = false,
  error
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredOptions = options.filter((crop) =>
    crop.toLowerCase().includes(search.toLowerCase())
  );

  const toggleCrop = (crop) => {
    if (value.includes(crop)) {
      onChange(value.filter((item) => item !== crop));
    } else {
      onChange([...value, crop]);
    }
  };

  const allSelected =
    options.length > 0 &&
    options.every((crop) => value.includes(crop));

  return (
    <div className="relative w-full">

      <label className="mb-2 block text-sm font-semibold text-gray-700">
        Primary Crops
        <span className="text-red-500"> *</span>
      </label>

      {/* Dropdown Button */}

      <button
        type="button"
        disabled={disabled}
        aria-expanded={open && !disabled}
        onClick={() => setOpen(!open)}
        className="flex min-h-12 w-full items-center
        justify-between rounded-lg border border-gray-300
        bg-gray-50 px-4 py-3 text-left text-sm
        focus:border-green-600 focus:outline-none
        disabled:cursor-not-allowed disabled:bg-gray-100"
      >
        <span>
          {value.length > 0
            ? `${value.length} Crops Selected`
            : "Select Primary Crops"}
        </span>

        <span>{open && !disabled ? "▲" : "▼"}</span>
      </button>

      {/* Dropdown List */}

      {open && !disabled && (
        <div className="absolute z-50 mt-2 w-full
        rounded-lg border border-gray-200 bg-white
        p-3 shadow-lg">

          {/* Search Input */}

          <input
            type="text"
            placeholder="Search crops..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-3 w-full rounded-lg border
            border-gray-300 p-2 text-sm
            outline-none focus:border-green-600"
          />

          {/* Select All */}

          <label className="mb-2 flex cursor-pointer
          items-center gap-3 border-b p-2">

            <input
              type="checkbox"
              checked={allSelected}
              onChange={() =>
                onChange(allSelected ? [] : [...options])
              }
              className="h-4 w-4 accent-green-700"
            />

            Select All

          </label>

          {/* Crop Options */}

          <div className="max-h-56 overflow-y-auto">

            {filteredOptions.map((crop) => (
              <label
                key={crop}
                className="flex cursor-pointer items-center
                gap-3 rounded-md p-2 text-sm
                hover:bg-green-50"
              >
                <input
                  type="checkbox"
                  checked={value.includes(crop)}
                  onChange={() => toggleCrop(crop)}
                  className="h-4 w-4 accent-green-700"
                />

                {crop}

              </label>
            ))}

            {filteredOptions.length === 0 && (
              <p className="p-2 text-sm text-gray-500">
                No crops found
              </p>
            )}

          </div>

          {/* Done Button */}

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setSearch("");
            }}
            className="mt-3 w-full rounded-lg
            bg-green-700 py-2 text-sm font-semibold
            text-white hover:bg-green-800"
          >
            Done ({value.length})
          </button>

        </div>
      )}

      {/* Selected Crops */}

      <div className="mt-2 flex flex-wrap gap-2">

        {value.map((crop) => (
          <span
            key={crop}
            className="flex items-center gap-2
            rounded-full bg-green-100 px-3 py-1
            text-sm text-green-800"
          >
            {crop}

            <button
              type="button"
              disabled={disabled}
              aria-label={`Remove ${crop}`}
              onClick={() => toggleCrop(crop)}
              className="font-bold hover:text-red-600"
            >
              ×
            </button>

          </span>
        ))}

      </div>

      {/* Validation Error */}

      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}
