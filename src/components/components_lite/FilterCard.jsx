import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { RadioGroupItem } from "../ui/radio-group";

const filterData = [
  {
    filterType: "Location",
    array: [
      "Dhaka",
      "Rangpur",
      "Rajshahi",
      "Dinajpur",
      "Chittagong",
      "Cumilla",
      "Sylhet",
      "Mymensingh",
      "Noakhali",
      "Bogura",
    ],
  },
  {
    filterType: "Industry",
    array: [
      "IT",
      "Finance",
      "Marketing",
      "Sales",
      "Garments",
      "Education",
      "Healthcare",
    ],
  },
  {
    filterType: "Experience",
    array: ["0-3 years", "3-5 years", "5-7 years", "7+ years"],
  },
  {
    filterType: "Salary",
    array: ["0-50k", "50k-100k", "100k-200k", "200k+"],
  },
];

const FilterCard = () => {
  return (
    <aside className="rounded-lg border border-gray-200 bg-white p-5">
      <h2 className="text-lg font-semibold">Filter Jobs</h2>

      <hr className="my-4" />

      <div className="space-y-6">
        {filterData.map((filter) => (
          <div key={filter.filterType}>
            <h3 className="mb-3 text-sm font-semibold">
              {filter.filterType}
            </h3>

            <div className="space-y-3">
              {filter.array.map((item) => {
                const id = `${filter.filterType}-${item}`;

                return (
                  <div key={item} className="flex items-center gap-2">
                    <RadioGroupItem id={id} ></RadioGroupItem>

                    <Label
                      htmlFor={id}
                      className="cursor-pointer text-sm font-normal text-gray-600"
                    >
                      {item}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default FilterCard;