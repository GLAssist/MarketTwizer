import React, { useEffect, useState } from 'react';
import { Chart } from '../chart/chart';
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
                <span style={{
                  display: 'inline-block',
                  padding: '6px 10px',
                  border: '1px solid #cbd5e1',
                  borderRadius: '999px',
                  //    background: index === recentValues.length - 1 ? '#dbeafe' : '#fff',
                }}>
                  {new Date(value.date).toDateString()}
                </span>
              </td>
              <td>
                <span style={{
                  display: 'inline-block',
                  padding: '6px 10px',
                  border: '1px solid #cbd5e1',
                  borderRadius: '999px',
                  //    background: index === recentValues.length - 1 ? '#dbeafe' : '#fff',
                }}>
                  {value.close.toFixed(2)}
                </span>
              </td>
              <td>
                <span style={{
                  display: 'inline-block',
                  padding: '6px 10px',
                  border: '1px solid #cbd5e1',
                  borderRadius: '999px',
                  //    background: index === recentValues.length - 1 ? '#dbeafe' : '#fff',
                }}>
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
