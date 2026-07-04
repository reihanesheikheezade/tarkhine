import { RiSearch2Line } from "react-icons/ri";

function SearchInput() {
  return (
    <div className=" flex items-center justify-between border border-neutralColor-400 bg-mainWhite rounded-md overflow-hidden">
      <input
        type="text"
        placeholder="جستجو"
        className="py-2 px-4 outline-none placeholder:text-neutralColor-800 flex-1"
      />
      <button className="pl-4">
        <RiSearch2Line className="w-5 h-5" />
      </button>
    </div>
  );
}

export default SearchInput;
