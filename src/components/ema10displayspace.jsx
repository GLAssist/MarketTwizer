import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { load10Ema } from '../services/load10Ema.js';
import {
    setStockDetails,
    setStockDetailsError,
    setStockDetailsStatus,
    setSelectedStock
} from '../redux/slice.js';


export const Ema10DisplaySpace = () => {
    const [candle, setCandle] = useState(null);
    const dispatch = useDispatch();

    const stockDetails = useSelector((state) => state.stockDetails.options);
    const loadingStatus = useSelector((state) => state.stockDetails.status);
    const error = useSelector((state) => state.stockDetails.error);
    const configAPIError = useSelector((state) => state.stockDetails.error);
    const selectedStock = useSelector((state) => state.stockDetails.selectedStock);

    useEffect(() => {
        const baseUrl = import.meta.env.VITE_SCRIPT_API_URL?.trim();

        if (!baseUrl) {
            dispatch(setApiConfigurationError('Service Base Not Configured.'));
            setStatus(configAPIError);
            return;
        }

        dispatch(setStockDetailsStatus('loading'));

        load10Ema(baseUrl)
            .then((data) => {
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
        <div className="ema10-display-space">
            <span> {loadingStatus} </span>
            <select
                value={selectedStock?.value || ''}
                onChange={() => selectionChange(event)}
            >
                <option value="">Select a Script...</option>
                {stockDetails.map(item => (
                    <option key={item.value} value={item.value}>
                        {item.label}
                    </option>
                ))}
            </select>

            {selectedStock &&
                <div>
                    <span> Stock: {selectedStock.label} ➞ Trend: {selectedStock.details.trend} </span>
                    <span> ➞ Max Vol: {candle?.volume?.toLocaleString("en-IN") || 0} -- Date: {new Date(candle?.date).toDateString() || 'N/A'} </span>
                    <span> ➞ ➞ Close: {candle?.close || 0} -- High: {candle?.high || 0} -- Low: {candle?.low || 0} </span>
                </div>
            }
        </div>
    );
};
