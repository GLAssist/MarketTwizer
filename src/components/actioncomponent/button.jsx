import './button.css'
import { useDispatch } from 'react-redux';
import { load10Ema } from '../../services/load10Ema.js'
import {
    setStockDetails,
    setStockDetailsError,
    setStockDetailsStatus,
    setApiConfigurationError,
    setSelectedStock
} from '../../redux/slice.js';

export const LoadScript = ({ children }) => {
  const dispatch = useDispatch();
  const loadScriptBtn = () => {
    const baseUrl = import.meta.env.VITE_SCRIPT_API_URL?.trim();
     
    if (!baseUrl) {
      dispatch(setApiConfigurationError('Service Base Not Configured.'));
      setStatus(configAPIError);
      return;
    }
    dispatch(setStockDetailsStatus('Loading...'));
    load10Ema(baseUrl)
      .then((data) => {
        alert(baseUrl)
        const formattedOptions = Object.entries(data).map(([symbol, details]) => ({
          label: symbol,
          value: symbol,
          details,
        }));
        dispatch(setStockDetails(formattedOptions));
      })
      .catch((fetchError) => {
        console.error('Error loading EMA 10 data:', fetchError);
        dispatch(setStockDetailsError(fetchError?.message || 'Failed to load EMA 10 data.'));
      });
  }

  return (
    <button onClick={loadScriptBtn}>
      {children}
    </button>
  )
}
