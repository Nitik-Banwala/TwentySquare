const Heading = ({ title, className }) => {
  return (
    <div
      className={`${className} bg-linear-to-r from-black to-gradient bg-clip-text text-transparent lg:text-7xl leading-100 font-semibold`}
    >
      {title}
    </div>
  );
};

export default Heading;
