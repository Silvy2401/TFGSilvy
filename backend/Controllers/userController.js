export class UserController {
    constructor({ UserModel }) {
        this.UserModel = UserModel;
    }

    // POST /usuarios/registro - Registrar un nuevo usuario
    register = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { nombre, email, password } = req.body;

            if (!nombre || !email || !password) {
                return res.status(400).json({ error: 'Todos los campos son obligatorios' });
            }

            // Verificar si el email ya existe
            const existingUser = await this.UserModel.getByEmail({ email });
            if (existingUser) {
                return res.status(409).json({ error: 'El email ya está registrado' });
            }

            const newUser = await this.UserModel.create({ nombre, email, password });
            res.status(201).json({ 
                message: 'Usuario registrado exitosamente',
                usuario: {
                    id: newUser.id,
                    nombre: newUser.nombre,
                    email: newUser.email
                }
            });

        } catch (error) {
            console.error('Error al registrar usuario:', error);
            res.status(500).json({ error: 'Error al registrar usuario', detalles: error.message });
        }
    }

    // POST /usuarios/login - Iniciar sesión
    login = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
            }

            const user = await this.UserModel.authenticate({ email, password });
            
            if (!user) {
                return res.status(401).json({ error: 'Credenciales incorrectas' });
            }

            res.status(200).json({ 
                message: 'Login exitoso',
                usuario: {
                    id: user.id,
                    nombre: user.nombre,
                    email: user.email
                }
            });

        } catch (error) {
            console.error('Error al iniciar sesión:', error);
            res.status(500).json({ error: 'Error al iniciar sesión', detalles: error.message });
        }
    }

    // GET /usuarios/perfil/:id - Obtener perfil de usuario
    getProfile = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { id } = req.params;
            const user = await this.UserModel.getById({ id });

            if (!user) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }

            res.status(200).json({
                id: user.id,
                nombre: user.nombre,
                email: user.email,
                fecha_registro: user.fecha_registro
            });

        } catch (error) {
            console.error('Error al obtener perfil:', error);
            res.status(500).json({ error: 'Error al obtener perfil', detalles: error.message });
        }
    }

    // GET /usuarios/:userId/favoritos - Obtener eventos favoritos del usuario
    getFavorites = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId } = req.params;
            const favorites = await this.UserModel.getFavorites({ userId });
            res.status(200).json(favorites);

        } catch (error) {
            console.error('Error al obtener favoritos:', error);
            res.status(500).json({ error: 'Error al obtener favoritos', detalles: error.message });
        }
    }

    // POST /usuarios/:userId/favoritos - Agregar evento a favoritos
    addFavorite = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId } = req.params;
            const { evento_id, evento_nombre, evento_fecha, evento_imagen } = req.body;

            if (!evento_id || !evento_nombre) {
                return res.status(400).json({ error: 'evento_id y evento_nombre son obligatorios' });
            }

            await this.UserModel.addFavorite({ userId, evento_id, evento_nombre, evento_fecha, evento_imagen });
            res.status(201).json({ message: 'Evento agregado a favoritos' });

        } catch (error) {
            console.error('Error al agregar favorito:', error);
            res.status(500).json({ error: 'Error al agregar favorito', detalles: error.message });
        }
    }

    // DELETE /usuarios/:userId/favoritos/:eventoId - Eliminar evento de favoritos
    removeFavorite = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId, eventoId } = req.params;
            await this.UserModel.removeFavorite({ userId, eventoId });
            res.status(200).json({ message: 'Evento eliminado de favoritos' });

        } catch (error) {
            console.error('Error al eliminar favorito:', error);
            res.status(500).json({ error: 'Error al eliminar favorito', detalles: error.message });
        }
    }
}
