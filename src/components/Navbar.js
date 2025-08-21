import { Link } from 'react-router-dom';


export default function Navbar() {
  return (
    <div> 
        <div className="navbar bg-[#171D1C] py-5">
        <div className="navHolder flex justify-around " >
          <div className="navLogo text-white">[ LOGO ] <span>[ LOGONAME ]</span></div>
          <div className="navButtons">
            <ul className=" flex gap-10 text-white font-[Abel] text-[20px] font-bold">
              <Link to="/"><li className="cursor-pointer">HOME</li></Link>
              <Link to="/help"><li className="cursor-pointer">HELP?</li></Link>
              <Link to="/Contact Us"><li className="cursor-pointer">Contact Us</li></Link>
              <Link to="/settings"><li className="cursor-pointer"><img src="/settings.png" alt="Settings" /></li></Link>
            </ul>
          </div>
        </div>
      </div>
      </div>
  )
}
