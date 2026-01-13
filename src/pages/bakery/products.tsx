import React, { useEffect, useState } from 'react'

import Layout from '../../components/layout/ui'
import OrdersTable from '../../components/orders/order-table/ui'
import { Button, Group, Title } from '@mantine/core';
import axios from 'axios';
import { AdminSideBar } from '../../components/layout/sidebar/admin-sidebar';
import { BakerySideBar } from '../../components/layout/sidebar/bakery-sidebar';
import ProductTable from '../../components/products/product-table/ui';
import CreateProductModal from '../../components/products/product-modal/create-modal/ui';
import ShowImageModal from '../../components/common/image-modal/ui';
import UpdateProductModal from '../../components/products/product-modal/update-modal/ui';

function Products() {
    const [products, setProducts] = useState([]);
    const [createOpened, setCreateOpened] = useState(false);
    const [editOpened, setEditOpened] = useState(false);
    const [showOpened, setShowOpened] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const handleEditProduct = (product: any) => {
        setSelectedProduct(product);
        setEditOpened(true);
    };
    const handleShowImage = (bakery: any) => {
        setSelectedImage(bakery);
        setShowOpened(true);
    };


    const loadProducts = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/dashboard/product`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );
            console.log(res.data.products)
            setProducts(res.data.products || []);

        } catch (error) {
            console.error("Error loading products:", error);
        } finally {

        }
    };


    useEffect(() => {
        loadProducts();
    }, []);

    return (<Layout dashboard sidebar={<BakerySideBar />}>
        <Group justify='space-between'>
            <Title my={40} c={'#141414'}>
                Product Management
            </Title>
            <Button h={50} w={125} color={'#978252'} radius={'26px'} onClick={() => setCreateOpened(true)}>Add Product</Button>
        </Group>
        <ProductTable
            data={products}
            onShowPicture={handleShowImage}
            onEdit={handleEditProduct}


        />
        <ShowImageModal url={selectedImage} opened={showOpened} onClose={() => setShowOpened(false)} />
        <CreateProductModal onClose={() => setCreateOpened(false)} opened={createOpened} />
        <UpdateProductModal onClose={() => setEditOpened(false)} opened={editOpened} productId={selectedProduct} onUpdated={() => loadProducts()} />
    </Layout>

    )
}

export default Products