import {unstable_noStore as noStore} from "next/cache";
import CabinCard from "./CabinCard";
import { getCabins } from "@/public/_lib/data-service";

type CabinListProps = {
  filter: string | string[];
};

type Cabin = {
  id: number;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  image: string;
};

async function CabinList({ filter }: CabinListProps) {
  // noStore();

  const cabins = await getCabins();
  
  if (!cabins.length) return null;
  
  let displayedCabins: Cabin[] = [];
  if (filter === "all") displayedCabins = cabins;
  if (filter === 'small') displayedCabins = cabins.filter((cabin) => cabin.maxCapacity <= 3);
  if (filter === 'medium') displayedCabins = cabins.filter((cabin) => cabin.maxCapacity >= 3 && cabin.maxCapacity <= 7);
  if (filter === 'large') displayedCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8 );

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {displayedCabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
