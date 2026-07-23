/**
 * 🎬 DirectorPedido (Frontend)
 *
 * Orquesta el PedidoBuilder con los datos provenientes del formulario.
 * Centraliza la lógica de ensamblaje para que el controlador
 * solo pase los datos crudos y reciba el pedido validado.
 */

import PedidoBuilder from "./PedidoBuilder.js";

class DirectorPedido {

    constructor() {

        this.builder = new PedidoBuilder();

    }

    construirPedido(datos) {

        console.log("🔨 [Builder] Datos recibidos:", datos);

        this.builder
            .reset()
            .setCanal(datos.canal)
            .setMesa(datos.mesa)
            .setCliente(datos.cliente)
            .setClienteNombre(datos.clienteNombre)
            .setDatosEntrega(
                datos.telefonoEntrega,
                datos.direccionEntrega
            )
            .setObservaciones(datos.observaciones);

        datos.items.forEach(item => {

            this.builder.agregarProducto(
                item,
                item.cantidad,
                item.observacion
            );

        });

        if (datos.promocion) {

            this.builder.aplicarPromocion(
                datos.promocion
            );

        }

        const pedido = this.builder
            .calcularTotal()
            .build();

        console.log("✅ [Builder] Pedido construido:", pedido);

        return pedido;

    }

}

export default new DirectorPedido();
