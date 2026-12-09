import { getCountries } from "@/public/_lib/data-service";

// Let's imagine your colleague already built this component 😃

type SelectCountryProps = {
  defaultCountry: string;
  name: string;
  id: string;
  className?: string;
};

async function SelectCountry({
  defaultCountry,
  name,
  id,
  className,
}: SelectCountryProps) {
  const countries = await getCountries();
  const flag =
    countries.data.objects.find(
      (country) => country.names.common === defaultCountry,
    )?.flag.url_svg ?? "";

  return (
    <select
      key={defaultCountry}
      name={name}
      id={id}
      // Here we use a trick to encode BOTH the country name and the flag into the value. Then we split them up again later in the server action
      defaultValue={`${defaultCountry}%${flag}`}
      className={className}
    >
      <option value="">Select country...</option>
      {countries.data.objects.map((c) => (
        <option
          key={c.names.common}
          value={`${c.names.common}%${c.flag.url_svg}`}
        >
          {c.names.common}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;
