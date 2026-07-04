import { LoaderIcon } from "react-hot-toast"


function Loader() {
  return (
    <div>
      <p className="flex items-center gap-4 my-4 mx-auto text-indigo-600 ">Loading Data ...</p>
      <LoaderIcon className="w-5 h-5" />
    </div>
  )
}

export default Loader