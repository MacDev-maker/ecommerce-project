import { NavLink, useNavigate, useSearchParams } from 'react-router';
import { useState } from 'react';
import './Header.css';
import MobileLogoWhite from '../assets/images/mobile-logo-white.png';
import LogoWhiteImage from '../assets/images/logo-white.png';
import CartIcon from '../assets/icons/cart-icon.png';
import SearchIcon from '../assets/icons/search-icon.png';

type HeaderProps = {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[];
}

type eventProps = {
  target: {
    value: string;
  }
}

export function Header({ cart }: HeaderProps) {
  const [searchParams] = useSearchParams();
  const searchUrlParams = searchParams.get('search');

  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  const [search, setSearch] = useState(searchUrlParams || '');

  const saveSearch = (event: eventProps) => {
    setSearch(event.target.value);
  };

  const searchUrl = () => {
    navigate(`/?search=${search}`);
  };

  const navigate = useNavigate();
  
  return (
    <>
      <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo"
              src={LogoWhiteImage} />
            <img className="mobile-logo"
              src={MobileLogoWhite} />
          </NavLink>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="search" placeholder="Search" value={search} onChange={saveSearch}/>

          <button className="search-button" onClick={searchUrl}>
            <img className="search-icon" src={SearchIcon}/>
          </button>
        </div>

        <div className="right-section">
          <NavLink className="login-link header-link" to="/login">
            <span className="login-text">Login</span>
          </NavLink>

          <NavLink className="orders-link header-link" to="/orders">

            <span className="orders-search">Orders</span>
          </NavLink>

          <NavLink className="cart-link header-link" to="/checkout">
            <img className="cart-icon" src={CartIcon} />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-search">Cart</div>
          </NavLink>
        </div>
      </div>
    </>
  );
}