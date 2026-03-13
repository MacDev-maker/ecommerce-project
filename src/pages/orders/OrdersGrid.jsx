import { OrderHeader } from "./OrderHeader";
import { OrderDetailsGird } from "./OrderDetailsGrid";

export function OrdersGrid({ orders, loadCart }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">

            <OrderHeader order={order} />

            <OrderDetailsGird order={order} loadCart={loadCart} />
          </div>
        );
      })}
    </div>
  );
}