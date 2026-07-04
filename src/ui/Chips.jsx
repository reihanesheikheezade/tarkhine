function Chips({title,className=""}) {
  return (
    <li className=" px-2 rounded-lg flex items-center justify-center gap-x-1 py-1 bg-neutralColor-300  text-nowrap ">
      <span className="block">{title}</span>
      <span className="w-[0.3rem] h-[0.6rem] xl:w-[0.5rem] xl:h-[0.8rem] flex items-center justify-center">
        <svg
          width="5"
          height="9"
          viewBox="0 0 5 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3.9225 8.66875C3.8275 8.66875 3.7325 8.63375 3.6575 8.55875L0.3975 5.29875C-0.1325 4.76875 -0.1325 3.89875 0.3975 3.36875L3.6575 0.10875C3.8025 -0.03625 4.0425 -0.03625 4.1875 0.10875C4.3325 0.25375 4.3325 0.49375 4.1875 0.63875L0.9275 3.89875C0.6875 4.13875 0.6875 4.52875 0.9275 4.76875L4.1875 8.02875C4.3325 8.17375 4.3325 8.41375 4.1875 8.55875C4.1125 8.62875 4.0175 8.66875 3.9225 8.66875Z"
            fill="#353535"
          />
        </svg>
      </span>
    </li>
  );
}

export default Chips;
