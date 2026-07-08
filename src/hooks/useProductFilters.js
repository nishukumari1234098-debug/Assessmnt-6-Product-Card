import { useState } from "react";


function useProductFilters(){
const [searchQuery,setSearchQuery] = useState("");
const [sortOption,setSortOption] = useState("");



return {

searchQuery,
setSearchQuery,

sortOption,
setSortOption

};


}


export default useProductFilters;