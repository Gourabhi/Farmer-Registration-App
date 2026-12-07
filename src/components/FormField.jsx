
function FormField({
  label,
  name,
  type = "text",
  placeholder,
  options,
  register,
  error,
  disabled = false,
  rules = {},
  ...rest
}) {

  const inputStyle = `
    w-full
    min-w-0
    h-12
    px-4
    rounded-lg
    border
    bg-[#fafcfb]
    text-sm
    text-[#233b2b]
    outline-none
    transition-all
    duration-200
    placeholder:text-gray-400
    focus:bg-white
    focus:ring-2
    disabled:bg-gray-100
    disabled:cursor-not-allowed
    ${error
      ? "border-red-500 focus:ring-red-200"
      : "border-[#d5ded7] focus:border-green-600 focus:ring-green-100"
    }
  `;

  return (

    <div className="flex flex-col gap-2">

      {/* Field Label */}

      <label
        htmlFor={name}
        className="text-sm font-semibold text-[#24372c]"
      >
        {label}

        <span className="ml-1 text-red-500">
          *
        </span>

      </label>


      {/* Dropdown Field */}

      {options ? (

        <select
          id={name}
          {...register(name, rules)}
          disabled={disabled}
          className={`${inputStyle} cursor-pointer`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          {...rest}
        >

          <option value="">
            Select {label}
          </option>

          {options.map((option) => {

            const value =
              typeof option === "string"
                ? option
                : option.value;

            const text =
              typeof option === "string"
                ? option
                : option.label;

            return (

              <option key={value} value={value}>
                {text}
              </option>

            );

          })}

        </select>

      ) : (

        /* Normal Input Field */

        <input
          id={name}
          type={type}
          placeholder={placeholder}
          {...register(name, rules)}
          disabled={disabled}
          className={inputStyle}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          {...rest}
        />

      )}


      {/* Validation Error */}

      {error && (

        <p
          id={`${name}-error`}
          className="text-xs font-medium text-red-600"
        >
          {error.message}
        </p>

      )}
      

    </div>

  );

}

export default FormField;
