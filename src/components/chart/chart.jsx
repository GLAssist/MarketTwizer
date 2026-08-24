import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

export const Chart = () => {
    const chartRef = useRef(null);
    const chartDetail = useSelector((state) => state.stockDetails?.selectedStock?.details)

    useEffect(() => {
        if (chartDetail) {
            displaychart(chartDetail);
        }
    }, [chartDetail]);

    const displaychart = (details) => {
        const width = 400;
        const height = 200;
        const Pad = 20;
        const series = {
            'price': details.candles?.map(candle => candle.close),
            'ema10': details.ema10
        };

        const panel = document.createElement('div');

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

        const WIDTH = Math.max(series.price.length, series.ema10.length);


        const minY = Math.min(...series.price, ...series.ema10);
        const maxY = Math.max(...series.price, ...series.ema10);

        const yScale = v =>
            (height-Pad)- (((v - minY) / (maxY - minY)) * (height-2*Pad));

        const xScale = i =>
            Pad + i * ((width-2*Pad) / (WIDTH - 1));

        function makePath(key) {
            return series[key]
                .map((d, i) =>
                    `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(d)}`
                )
                .join(' ');
        }

        const candle = document.createElementNS(svg.namespaceURI, 'path');
        candle.setAttribute('d', makePath('price'));
        candle.setAttribute('class', 'candle');
        candle.setAttribute('fill', 'none');
        candle.setAttribute('stroke', '#35ff68');
        candle.setAttribute('stroke-width', '0.5');
        svg.appendChild(candle);

        const ema10 = document.createElementNS(svg.namespaceURI, 'path');
        ema10.setAttribute('d', makePath('ema10'));
        ema10.setAttribute('class', 'ema10');
        ema10.setAttribute('fill', 'none');
        ema10.setAttribute('stroke', '#ff6b35');
        ema10.setAttribute('stroke-width', '0.5');
        svg.appendChild(ema10);

        panel.appendChild(svg);
        chartRef.current.innerHTML = '';
        chartRef.current.appendChild(panel);

    }

    return (
        <div>
            <div ref={chartRef} className="chart-container"></div>
        </div>

    );
}
