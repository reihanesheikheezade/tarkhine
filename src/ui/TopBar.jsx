function TopBar({ children }) {
  return (
    <div className="md:hidden w-full relative flex justify-center items-center text-mainWhite bg-primary p-4">
      <span className="text-base font-bold">تماس با ما</span>
      {children}
    </div>
  );
}

export default TopBar;
