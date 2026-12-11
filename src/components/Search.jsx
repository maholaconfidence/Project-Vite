function Search() {
  return (
    <div className=" px-3 m-4 mt-5 flex justify-between bg-gray-200/100 py-4 rounded-2xl b">
        <div className="flex gap-3 px-3 items-center">
      <div className="mt-1">
        <svg 
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          viewBox="0 0 24 24"
        >
          <title>magnifier-linear</title>
          <g
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="1.5"
          >
            <circle cx="11.5" cy="11.5" r="9.5" />
            <path d="M18.2168 18.2178L21.9994 22.0004" />
          </g>
        </svg>{" "}
        
      </div>
      <div className="text-gray-700/40">Health packages</div>
        </div>
      <img src="/images/settings-sliders.png" alt="filter icons" className="w-6 h-6" />
    </div>
  );
}
export default Search;
