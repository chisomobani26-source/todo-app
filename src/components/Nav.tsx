import { Link } from 'react-router-dom';

function Nav(){
  return(
    <nav>
      <Link to="/">home</Link>
      <Link to="/users/chisom.codes26">chisom.codes26</Link>
      <Link to="/users/jeremy doku">jeremy doku</Link>
      <Link to="/users/tom holland">tom holland</Link>
    </nav>
  )
}

export default Nav;