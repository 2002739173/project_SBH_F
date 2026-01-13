import { useEffect, useState } from "react";
import {
    Button,
    Container,
    Group,
    SimpleGrid,
    Stack,
    Text,
    TextInput,
    Title,
    Skeleton,
} from "@mantine/core";
import axios from "axios";
import Layout from "../../components/layout/ui";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { BakeryCard } from "../../components/bakeries/bakery-card/ui";

// ---------------------- TYPES ----------------------
interface Bakery {
    id: number;
    name: string;
    city: string;
    description: string;
    image_url: string;
    rating_average: string;
}

interface BakeriesResponse {
    recommended_bakeries: Bakery[];
    all_bakeries: {
        data: Bakery[];
        current_page: number;
        last_page: number;
    };
}

const Bakeries: React.FC = () => {
    const [recommended, setRecommended] = useState<Bakery[]>([]);
    const [bakeries, setBakeries] = useState<Bakery[]>([]);
    const [search, setSearch] = useState<string>("");
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [lastPage, setLastPage] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(false);

    // ---------------------- FETCH DATA ----------------------
    const loadBakeries = async (page = 1) => {
        const token = localStorage.getItem("token");
        setLoading(true);
        try {
            const res = await axios.get<BakeriesResponse>(
                `http://127.0.0.1:8000/api/customer/bakeries?page=${page}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );


            setBakeries(res.data.all_bakeries.data || []);
            setCurrentPage(res.data.all_bakeries.current_page);
            setLastPage(res.data.all_bakeries.last_page);
        } catch (error) {
            console.error("Error loading bakeries:", error);
        } finally {
            setLoading(false);
        }
    };
    const loadRecomndedBakeries = async () => {
        const token = localStorage.getItem("token");
        setLoading(true);
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/customer/recommendation-data`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setRecommended(res.data.bakeries || []);

        } catch (error) {
            console.error("Error loading  recomnded bakeries:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBakeries(1);
        loadRecomndedBakeries()
    }, []);

    const skeletons = Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} height={250} radius="md" animate />
    ));

    return (
        <Layout>
            <Container size={1213} mx="auto">
                {/* ---------------------- PAGE HEADER ---------------------- */}
                <Stack gap={22}>
                    <Title fz={45} c="#242424">
                        All Bakeries
                    </Title>
                    <Text c="#767676" fz={32}>
                        Search and order from one of the bakeries
                    </Text>

                    <Group wrap="nowrap" justify="space-between">
                        <TextInput
                            placeholder="Search bakeries..."
                            value={search}
                            onChange={(e) => setSearch(e.currentTarget.value)}
                            styles={{
                                input: {
                                    height: 69,
                                    borderColor: "#978252",
                                    borderRadius: 21,
                                },
                            }}
                            w={1050}
                        />

                        <Button
                            w={141}
                            h={69}
                            radius={21}
                            color="#978252"
                            variant="outline"
                            style={{ color: "black" }}
                            onClick={() => loadBakeries(1)}
                        >
                            Filter
                        </Button>
                    </Group>
                </Stack>

                {/* ---------------------- RECOMMENDED BAKERIES ---------------------- */}
                <Stack gap={44} mt={40}>
                    <Title c="#978252" fw={500} fz={32}>
                        Recommended Bakeries
                    </Title>

                    <SimpleGrid cols={3} spacing="lg">
                        {loading
                            ? skeletons
                            : recommended.length === 0
                                ? <Text>No recommended bakeries found.</Text>
                                : recommended.map((bakery) => (
                                    <BakeryCard
                                        key={bakery.id}
                                        id={bakery.id}
                                        name={bakery.name}
                                        description={bakery.description}
                                        image={bakery.image_url || ""}
                                        rating={bakery.rating_average}
                                    />
                                ))}
                    </SimpleGrid>
                </Stack>

                {/* ---------------------- ALL BAKERIES ---------------------- */}
                <Stack gap={44} mt={40}>
                    <Title c="#978252" fw={500} fz={32}>
                        All Bakeries
                    </Title>

                    <SimpleGrid cols={3} spacing="lg">
                        {loading
                            ? skeletons
                            : bakeries.length === 0
                                ? <Text>No bakeries found.</Text>
                                : bakeries.map((bakery) => (
                                    <BakeryCard
                                        key={bakery.id}
                                        id={bakery.id}
                                        name={bakery.name}
                                        description={bakery.description}
                                        image={bakery.image_url || ""}
                                        rating={bakery.rating_average}
                                    />
                                ))}
                    </SimpleGrid>

                    {/* ---- Pagination ---- */}
                    <Group mt={20} justify="center">
                        <Button
                            variant="transparent"
                            leftSection={
                                <IconChevronLeft
                                    size={25}
                                    color={currentPage === 1 ? "#A1A1A1" : "#978252"}
                                />
                            }
                            disabled={currentPage === 1}
                            onClick={() => loadBakeries(currentPage - 1)}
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
                            onClick={() => loadBakeries(currentPage + 1)}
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

export default Bakeries;
