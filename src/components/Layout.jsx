const Layout = ({ title, children }) => {
  return (
    <section className="flex flex-col w-full h-screen px-2.5">
      <h1 className="text-4xl font-bold text-gray-800">{title}</h1>
      {children}
    </section>
  );
};

export default Layout;
