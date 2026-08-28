import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const categories = [
  "Software Engineer",
  "Product Manager",
  "Designer",
  "Sales Associate",
  "Marketing Specialist",
  "Data Analyst",
  "Customer Support",
  "Human Resources",
  "Finance Manager",
  "Operations Coordinator",
];

const Categories = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Categories
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            Explore job opportunities across various categories and find the
            perfect role that matches your skills and interests.
          </p>
        </div>

        {/* Categories Carousel */}
        <Carousel className="mx-auto w-full max-w-6xl px-10">
          <CarouselContent className="-ml-2">
            {categories.map((category) => (
              <CarouselItem
                key={category}
                className="basis-full pl-2 sm:basis-1/2 lg:basis-1/3"
              >
                <div className="flex min-h-14 cursor-pointer items-center justify-center rounded-xl border bg-gray-50 px-4 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <span className="text-center text-sm font-medium text-gray-700">
                    {category}
                  </span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default Categories;