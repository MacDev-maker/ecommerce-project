import { Link } from 'react-router';
import './CheckoutHeader.css';
import MobileImage from '../../assets/images/mobile-logo.png';
import LogoImage from '../../assets/images/logo.png';
import CheckoutLock from '../../assets/icons/checkout-lock-icon.png';

export function CheckoutHeader({ cart }) {
  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  return (
    <>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link to="/">
              <img className="logo" src={LogoImage} />
              <img className="mobile-logo" src={MobileImage} />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<Link className="return-to-home-link"
              to="/">{totalQuantity} items</Link>)
          </div>

          <div className="checkout-header-right-section">
            <img src={CheckoutLock} />
          </div>
        </div>
      </div>
    </>
  );
}