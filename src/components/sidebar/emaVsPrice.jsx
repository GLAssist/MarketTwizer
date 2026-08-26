import './emaVsPrice.css';
import { useSelector } from 'react-redux';


export const EmaVsPrice = () => {

  const selectedStock = useSelector((state) => state.stockDetails.selectedStock)

  return (
    <div className="ema10-chart">
      <table>
        <thead>
          <tr>
            <td>Date</td><td>C-Price</td><td>10-Ema</td>
          </tr></thead>
        <tbody>
          {selectedStock && selectedStock?.details?.candles?.map((value, index) => (
            <tr key={`${index}`}>
              <td>
                <span>
                  {new Date(value.date).toDateString()}
                </span>
              </td>
              <td>
                <span>
                  {value.close.toFixed(2)}
                </span>
              </td>
              <td>
                <span>
                  {selectedStock?.details?.ema10[index]?.toFixed(2)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
