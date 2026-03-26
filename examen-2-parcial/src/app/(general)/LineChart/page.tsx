'use client';

import { fetchAvgCategory } from '@/services/api';
import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

export default function AvgCategoryChart() {

    const [chartData, setChartData] = useState<any>(null);

    useEffect(() => {

        fetchAvgCategory().then((data) => {

            console.log(data);


            const labels = data.map((item: any) => item.category);


            const values = data.map((item: any) => item.dataValues?.avg_value ?? item.avg_value);

            setChartData({
                labels: labels,
                datasets: [
                    {
                        label: 'Promedio por categoría',
                        data: values,
                        fill: false,
                        borderColor: 'rgba(75,192,192,1)',
                        tension: 0.3
                    }
                ]
            });

        });

    }, []);

    return (

        <div style={{ width: '600px' }}>
            <h3>Promedio de productos por categoría</h3>

            {chartData ? (
                <Line data={chartData} />
            ) : (
                <p>Cargando...</p>
            )}

        </div>

    );

}