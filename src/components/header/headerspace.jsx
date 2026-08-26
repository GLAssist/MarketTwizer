import './headerspace.css';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    setStockDetailsStatus,
    setSelectedStock
} from '../../redux/slice.js';
import { LoadScript } from '../actioncomponent/button.jsx';


export const HeaderSpace = () => {
    const [candle, setCandle] = useState(null);
    const dispatch = useDispatch();

    const stockDetails = useSelector((state) => state.stockDetails.options);
    const loadingStatus = useSelector((state) => state.stockDetails.status);
    const error = useSelector((state) => state.stockDetails.error);
    const configAPIError = useSelector((state) => state.stockDetails.error);
    const selectedStock = useSelector((state) => state.stockDetails.selectedStock);

    useEffect(() => {    
        dispatch(setStockDetailsStatus('Click Load'));
    }, [dispatch]);

    const selectionChange = (event) => {
        const selectedItem = stockDetails.find(item => item.value === event.target.value);
        dispatch(setSelectedStock(selectedItem));
        // setting candle has Max Volume
        if (selectedItem && selectedItem.details && selectedItem.details?.candles.length > 0) {
            const result = selectedItem.details.candles.filter(
                (candle) => candle.volume >= selectedItem.details.candles.reduce(
                    (max, curr) => Math.max(max, curr.volume), 0));
            setCandle(result[0])
        }
    }

    return (
        <div className='header-space'>
            <table>
                <tr>
                    <td> <LoadScript >Load Script</LoadScript></td>
                    <td rowSpan={2}>
                        {selectedStock && <span> Trend: {selectedStock.details.trend} </span>}<br />
                        {selectedStock && <span>C: {candle?.close || 0} -- H: {candle?.high || 0} -- L: {candle?.low || 0} </span>}<br />
                        {selectedStock && <span>Date: {new Date(candle?.date).toDateString() || 'N/A'} Max Vol: {candle?.volume?.toLocaleString("en-IN") || 0}  </span>}
                    </td>
                </tr>
                <tr>
                    <td>
                        <select
                            value={selectedStock?.value || ''}
                            onChange={() => selectionChange(event)}
                        >
                            <option value="">{loadingStatus}</option>
                            {stockDetails.map(item => (
                                <option key={item.value} value={item.value}>
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </td>
                </tr>
            </table>
        </div>
    );
};
