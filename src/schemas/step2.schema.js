import { z } from 'zod';

export default z.object({
  password: z.string().min(6, 'Minimum 6 characters')
});
