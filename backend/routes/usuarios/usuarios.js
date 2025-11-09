import { Router } from 'express';
import { UserController } from '../../Controllers/userController.js';

export const createUserRouter = ({ UserModel }) => {
    const UserRouter = Router();
    const userController = new UserController({ UserModel });

    // POST /usuarios/registro - Registrar nuevo usuario
    UserRouter.post('/registro', userController.register);

    // POST /usuarios/login - Iniciar sesión
    UserRouter.post('/login', userController.login);

    // GET /usuarios/perfil/:id - Obtener perfil de usuario
    UserRouter.get('/perfil/:id', userController.getProfile);

    // GET /usuarios/:userId/favoritos - Obtener favoritos
    UserRouter.get('/:userId/favoritos', userController.getFavorites);

    // POST /usuarios/:userId/favoritos - Agregar favorito
    UserRouter.post('/:userId/favoritos', userController.addFavorite);

    // DELETE /usuarios/:userId/favoritos/:eventoId - Eliminar favorito
    UserRouter.delete('/:userId/favoritos/:eventoId', userController.removeFavorite);

    return UserRouter;
};
