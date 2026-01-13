import { useEffect, useState } from "react";
import {
    Button,
    Container,
    Group,
    SimpleGrid,
    Stack,
    Text,
    Title,
    Skeleton,
    Card,
    Rating,
    Image,
} from "@mantine/core";
import axios from "axios";
import Layout from "../../components/layout/ui";
import { IconChevronLeft, IconChevronRight, IconPlus } from "@tabler/icons-react";
import { ProductCard } from "../../components/products/product-card/ui";
import { useNavigate, useParams } from "react-router-dom";

interface Product {
    id: number;
    name: string;
    description?: string;
    price: number;
    image_url?: string
}

interface ProductsResponse {
    bakery_name: string;
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
    };
}

const Products: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [products, setProducts] = useState<Product[]>([]);

    const [bakeryName, setBakeryName] = useState<string>("");
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [lastPage, setLastPage] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate()
    const loadProducts = async (page = 1) => {
        setLoading(true);
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get<ProductsResponse>(
                `http://127.0.0.1:8000/api/customer/bakeries/${id}/products?page=${page}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setProducts(res.data.products.data || []);
            setBakeryName(res.data.bakery_name);
            setCurrentPage(res.data.products.current_page);
            setLastPage(res.data.products.last_page);
        } catch (error) {
            console.error("Error loading products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts(1);

    }, []);

    const skeletons = Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} height={250} radius="md" animate />
    ));

    return (
        <Layout>
            <Container size={1213} mx="auto">
                {/* ---------------------- HEADER ---------------------- */}
                <Stack w="100%" gap={22}>
                    <Group w="100%" wrap="nowrap" justify="space-between">
                        <Stack>
                            <Title fz={45} c="#242424">
                                {bakeryName || <Skeleton width={200} />}
                            </Title>
                            <Text c="#767676" fz={32}>
                                {bakeryName ? `Check out ${bakeryName} bakery products` : <Skeleton width={300} />}
                            </Text>
                        </Stack>
                        <Button
                            leftSection={<IconPlus />}
                            fw={500}
                            fz={22}
                            color="black"
                            onClick={() => navigate(`/Submit?bakery=${id}`)}
                            h={69}
                            w={180}
                            mt="md"
                            radius={16}
                            variant="outline"
                            style={{ color: "#978252" }}
                        >
                            Order Now
                        </Button>
                    </Group>
                </Stack>


                <Stack gap={44} mt={40}>
                    <SimpleGrid cols={3} spacing={20}>
                        {loading
                            ? skeletons
                            : products.length === 0
                                ? <Text>No Products found.</Text>
                                : products.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        id={product.id}
                                        name={product.name}
                                        description={product.description}
                                        price={product.price}
                                        image_url={product.image_url}
                                    />
                                ))}
                    </SimpleGrid>

                    <Group mt={44} justify="center">
                        <Button
                            variant="transparent"
                            leftSection={
                                <IconChevronLeft
                                    size={25}
                                    color={currentPage === 1 ? "#A1A1A1" : "#978252"}
                                />
                            }
                            disabled={currentPage === 1}
                            onClick={() => loadProducts(currentPage - 1)}
                            styles={{
                                root: {
                                    backgroundColor: "transparent",
                                    border: "none",
                                    "&[data-disabled]": {
                                        opacity: 1,
                                        backgroundColor: "transparent",
                                        color: "#B5B5B5",
                                    },
                                },
                            }}
                            fz={16}
                            fw={500}
                        >
                            Previous
                        </Button>

                        <Text c="#5C5C5C" fz={16} fw={500} mx={20}>
                            Page {currentPage} of {lastPage}
                        </Text>

                        <Button
                            variant="transparent"
                            rightSection={
                                <IconChevronRight
                                    size={25}
                                    color={currentPage === lastPage ? "#A1A1A1" : "#978252"}
                                />
                            }
                            disabled={currentPage === lastPage}
                            onClick={() => loadProducts(currentPage + 1)}
                            styles={{
                                root: {
                                    backgroundColor: "transparent",
                                    border: "none",
                                    "&[data-disabled]": {
                                        opacity: 1,
                                        backgroundColor: "transparent",
                                        color: "#B5B5B5",
                                    },
                                },
                            }}
                            fz={16}
                            fw={500}
                        >
                            Next
                        </Button>
                    </Group>
                </Stack>

            </Container>
        </Layout>
    );
};

export default Products
