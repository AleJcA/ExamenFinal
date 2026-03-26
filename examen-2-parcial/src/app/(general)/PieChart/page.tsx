'use client';

import { fetchCountBrand } from '@/services/api';
import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function BrandChart() {

    const [chartData, setChartData] = useState<any>(null);

    useEffect(() => {

        fetchCountBrand().then((data) => {

            console.log(data);


            const labels = data.map((item: any) => item.brand);


            const values = data.map((item: any) => item.total_products);

            setChartData({
                labels: labels,
                datasets: [
                    {
                        label: 'Cantidad de productos por marca',
                        data: values,
                        backgroundColor: [
                            'rgba(255,99,132,0.6)',
                            'rgba(54,162,235,0.6)',
                            'rgba(255,206,86,0.6)',
                            'rgba(75,192,192,0.6)',
                            'rgba(153,102,255,0.6)'
                        ]
                    }
                ]
            });

        });

    }, []);

    return (

        <div style={{ width: '400px' }}>
            <h3>Productos por marca</h3>

            {chartData ? (
                <Pie data={chartData} />
            ) : (
                <p>Cargando...</p>
            )}

        </div>

    );

}