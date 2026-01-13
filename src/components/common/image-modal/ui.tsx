import React, { useEffect, useState } from "react";
import {
    Modal,

    Image,

    AspectRatio,
} from "@mantine/core";
+
    "@tabler/icons-react";

interface EditBakeryModalProps {
    opened: boolean;
    onClose: () => void;
    url: string | null; // bakery to edit

}

const ShowImageModal: React.FC<EditBakeryModalProps> = ({
    opened,
    onClose,
    url,

}) => {




    return (
        <Modal opened={opened} onClose={onClose} title="Show Image" centered>
            <AspectRatio ratio={16 / 16} maw={450} mx="auto">
                <Image
                    src={url}
                    alt="Panda"
                />
            </AspectRatio>
        </Modal>
    );
};

export default ShowImageModal;
