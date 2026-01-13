import { Card, Group, Skeleton, Stack } from "@mantine/core";

function OrderCardSkeleton() {
    return (
        <Card withBorder radius={22} mt={20}>
            <Stack>

                {/* Header skeleton */}
                <Group align="flex-start">
                    <Skeleton height={78} width={78} radius="lg" />

                    <Stack gap={8} w={300}>
                        <Skeleton height={20} radius="sm" />
                        <Skeleton height={20} radius="sm" />
                    </Stack>

                    <Skeleton height={25} width={150} radius="sm" />
                </Group>

                {/* Stepper skeleton */}
                <Group justify="space-between" mt={20}>
                    <Stack gap={8} w={750}>
                        <Group justify="space-between">
                            <Skeleton height={18} width={100} radius="sm" />
                            <Skeleton height={18} width={100} radius="sm" />
                            <Skeleton height={18} width={100} radius="sm" />
                            <Skeleton height={18} width={100} radius="sm" />
                        </Group>

                        <Skeleton height={35} radius="xl" />
                    </Stack>

                    <Skeleton height={45} width={170} radius={13} />
                </Group>

                {/* Bottom text skeleton */}
                <Group justify="space-between" mt={10}>
                    <Group gap={10}>
                        <Skeleton height={16} width={80} radius="sm" />
                        <Skeleton height={16} width={120} radius="sm" />
                        <Skeleton height={16} width={100} radius="sm" />
                        <Skeleton height={16} width={140} radius="sm" />
                    </Group>

                    <Skeleton height={22} width={150} radius="sm" />
                </Group>

            </Stack>
        </Card>
    );
}

export default OrderCardSkeleton;
