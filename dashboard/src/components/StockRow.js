import { useContext } from "react";
import GeneralContext from "./GeneralContext";

const StockRow = ({ uid }) => {
  const { openBuyWindow, openSellWindow } = useContext(GeneralContext);

  return (
    <>
      <button onClick={() => openBuyWindow(uid)}>Buy</button>
      <button onClick={() => openSellWindow(uid)}>Sell</button>
    </>
  );
};

export default StockRow;
