import { Input } from '@mantine/core';
import { Box } from '@mantine/core';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <Box>
        <Input className='b-r-16' placeholder="Input component"/>
      </Box>
    </div>
  );
}
