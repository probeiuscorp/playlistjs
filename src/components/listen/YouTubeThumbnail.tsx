import { Box, Flex, Text } from '@chakra-ui/react';
import React from 'react';
import useSWR from 'swr';
import { fetchYouTubeTitle, getYouTubeOEmbedUrl } from './youtubeMetadata';

export type YouTubeThumbnailProps = {
  video: string
};
export function YouTubeThumbnail({ video }: YouTubeThumbnailProps) {
  const { data: title } = useSWR(getYouTubeOEmbedUrl(video), fetchYouTubeTitle, {
    revalidateOnFocus: false,
  });

  return (
    <Flex direction="column" align="center" h="100%" gap={1}>
      <Box flex="1" minH={0} w="100%">
        <img
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          src={`https://img.youtube.com/vi/${video}/0.jpg`}
          alt={title ?? `Thumbnail for YouTube video ${video}`}
        />
      </Box>
      {title && (
        <Text fontSize="sm" textAlign="center" noOfLines={1} title={title} maxW="40ch">
          {title}
        </Text>
      )}
    </Flex>
  );
}
