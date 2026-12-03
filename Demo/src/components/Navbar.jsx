
// // function Navbar() {
// //     return (
// //         <div>
// //             <nav>
// //                 <h2>My Website</h2>
// //                 <a href="#home">Home</a> {" "}
// //                 <a href="#about">About</a> {" "}
// //                 <a href="#courses">Courses</a>
// //             </nav>
// //             <hr />
// //         </div>
// //     )
// // }

// // export default Navbar;

// // import { NavLink } from "react-router-dom";

// // function Navbar() {
// //   return (
// //     <nav>
// //       <NavLink to="/">Page1</NavLink> {"|"}
// //       <NavLink to="/page2">Page 2</NavLink>  {"|"}
// //       <NavLink to="/page3">Page 3</NavLink> {"|"}
// //       <NavLink to="/page4">Page 4</NavLink>  {"|"}
// //       <NavLink to="/page5">Page 5</NavLink>
// //     </nav>
// //   );
// // }

// // export default Navbar;



// import { NavLink, Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <Link to="/" className="logo">
//         NOVA<span>.</span>
//       </Link>

//       <div className="nav-links">
//         <NavLink to="/" end>Home</NavLink>
//         <NavLink to="/page2">Explore</NavLink>
//         <NavLink to="/page3">Contact</NavLink>
//       </div>

//       <Link to="/page3" className="nav-button">
//         Let's Talk ↗
//       </Link>
//     </nav>
//   );
// }

// export default Navbar;


import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        NOVA<span>.</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/page2">Explore</NavLink>
        <NavLink to="/page3">Contact</NavLink>
      </nav>

      <Link to="/page3" className="nav-button">
        Let's Talk <span>↗</span>
      </Link>
    </header>
  );
}

export default Navbar;
