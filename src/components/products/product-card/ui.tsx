import React from "react";
import {

    Card,

    Group,

    Image,

    Stack,
    Text,
} from "@mantine/core";

interface ProductCardProps {
    id: string | number;
    name: string;
    price: number;
    description?: string;
    image_url?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    id,
    name,
    price,
    description,
    image_url,
}) => {
    return (
        <Card

            h={332}
            w={360}
            shadow="sm"
            padding="lg"
            radius={26}
            withBorder
            style={{ borderColor: "#978252" }}
        >
            <Card.Section>
                <Image
                    src={
                        image_url
                            ? image_url
                            : "https://via.placeholder.com/360x200?text=No+Image"
                    }
                    alt={name}
                    height={200}
                    fit="cover"
                />
            </Card.Section>

            <Stack py={19} gap={9}> <Group justify='space-between'> <Text fz={22} c="#2E2E2E" fw={500}> {name} </Text> <Text fz={22} fw={500} c={'#978252'}>{price} $ a price</Text> </Group> <Text ta={'center'} size="16px" c="#5C5C5C" fw={500}> {description ?? "No description available"} </Text> </Stack>
        </Card>
    );
};
