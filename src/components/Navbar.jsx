import logo from "../assets/images/logo.png";
import Button from "../UI/Button";
function Navbar() {
  return (
    <nav className="px-3 m-1.5">
      <div className="flex items-center justify-between">
        <div className="w-13 h-13 py-3 px-3">
          <img className="rounded-full"
            src="https://th.bing.com/th/id/OIP.Uj04Dma2uECf8fcJgUe7ZwAAAA?w=108&h=108&c=1&bgcl=7ee6ba&r=0&o=7&dpr=2&pid=ImgRC&rm=3"
            alt="profile pic"
          />
        </div>

        <div className="text-sm bg-gray-200/100 px-3 py-2 px-5 rounded-full">
          Abuja, Nigeria
        
        </div>
        <div className="bg-gray-200/100 px-1 py-2 px-3 rounded-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20px"
            height="20px"
            viewBox="0 0 24 24"
          >
            <title>notification</title>
            <path
              fill="currentColor"
              d="M10.146 3.248a2 2 0 0 1 3.708 0A7 7 0 0 1 19 10v4.697l1.832 2.748A1 1 0 0 1 20 19h-4.535a3.501 3.501 0 0 1-6.93 0H4a1 1 0 0 1-.832-1.555L5 14.697V10c0-3.224 2.18-5.94 5.146-6.752M10.586 19a1.5 1.5 0 0 0 2.829 0zM12 5a5 5 0 0 0-5 5v5a1 1 0 0 1-.168.555L5.869 17H18.13l-.963-1.445A1 1 0 0 1 17 15v-5a5 5 0 0 0-5-5"
            />
          </svg>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
