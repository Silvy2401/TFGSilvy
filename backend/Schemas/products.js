import z from 'zod';

const productSchema = z.object({
        brand: z.string({
            required_error: 'La marca es obligatoria',
            invalid_type_error: 'La marca debe ser una cadena de texto'
        }),
        name: z.string({
            required_error: 'El nombre es obligatorio',
            invalid_type_error: 'El nombre debe ser una cadena de texto'
        }),
        price: z.number().positive(),
        price_sign: z.string().optional(),
        currency: z.string().optional(),
        image_link: z.string().url().optional(),
        product_link: z.string().url().optional(),
        website_link: z.string().url().optional(),
        description: z.string().optional(),
        rating: z.number().min(0).max(10).optional(),
        category: z.enum(["Powder", "Cream", "Pencil", "Liquid", "Gel", "Palette", "Concealer", 
                          "Contour", "Bb cc", "Mineral", "Highlighter", "Lipstick", "Lip gloss", 
                          "Lip stain"]).optional(),
        product_type: z.enum(["Blush", "Bronzer", "Eyebrow", "Eyeliner", "Eyeshadow", "Foundation",
                              "Lip Liner", "Lipstick", "Mascara", "Nail Polish"]).optional(),
        tag_list: z.array(z.string()).optional(),
        product_api_url: z.string().url().optional(),
        api_featured_image: z.string().url().optional(),
        product_colors: z.array(z.object({
            hex_value: z.string().regex(/^#([0-9A-Fa-f]{3}){1,2}$/),
            colour_name: z.string()
        })).optional()
    })

export function validateProduct(product) { 
    return productSchema.safeParse(product);   
}

export function validatePartialProduct(product) {
    return productSchema.partial().safeParse(product);
}

