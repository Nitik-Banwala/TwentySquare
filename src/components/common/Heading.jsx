const Heading = ({ title, className }) => {
  return (
    <div
      className={`${className} bg-linear-to-b from-[#000000] to-gradient bg-clip-text lg:text-7xl leading-100 font-semibold`}
    >
      {title}
    </div>
  );
};

export default Heading;
