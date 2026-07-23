class PedidoBuilder {

    constructor() {

        this.reset();

    }

    reset() {

        this.pedido = {

            canal: "MESA",

            mesa: null,

            cliente: null,

            clienteNombre: "",

            items: [],

            total: 0,

            estado: "PENDIENTE",

            telefonoEntrega: "",

            direccionEntrega: "",

            observaciones: ""

        };

        return this;

    }

    setCanal(canal = "MESA") {

        this.pedido.canal = String(canal).toUpperCase();

        return this;

    }

    setMesa(mesa) {

        this.pedido.mesa = mesa;

        return this;

    }

    setCliente(cliente) {

        this.pedido.cliente = cliente;

        return this;

    }

    setClienteNombre(clienteNombre = "") {

        this.pedido.clienteNombre = clienteNombre;

        return this;

    }

    setMesero(mesero) {

        this.pedido.mesero = mesero;

        return this;

    }

    setDatosEntrega(telefonoEntrega = "", direccionEntrega = "") {

        this.pedido.telefonoEntrega = telefonoEntrega;

        this.pedido.direccionEntrega = direccionEntrega;

        return this;

    }

    setObservaciones(observaciones = "") {

        this.pedido.observaciones = observaciones;

        return this;

    }

    agregarProducto(producto, cantidad, observacion = "") {

        if (cantidad <= 0) {

            throw new Error("Cantidad inválida.");

        }

        if (!producto || producto.precio <= 0) {

            throw new Error("Precio inválido.");

        }

        const subtotal = producto.precio * cantidad;

        this.pedido.items.push({

            producto: producto._id || producto.producto,

            nombre: producto.nombre,

            cantidad,

            precio: producto.precio,

            subtotal,

            observacion

        });

        this.pedido.total += subtotal;

        return this;

    }

    aplicarPromocion(promocion) {

        if (!promocion) {

            return this;

        }

        this.pedido.total -=
            this.pedido.total *
            (promocion.descuento / 100);

        return this;

    }

    calcularTotal() {

        this.pedido.total = Number(

            this.pedido.total.toFixed(2)

        );

        return this;

    }

    validar() {

        if (
            this.pedido.canal !== "TELEFONO" &&
            !this.pedido.mesa
        ) {

            throw new Error(
                "Debe seleccionar una mesa."
            );

        }

        if (this.pedido.items.length === 0) {

            throw new Error(
                "Debe agregar al menos un producto al pedido."
            );

        }

        if (this.pedido.total <= 0) {

            throw new Error(
                "Total inválido."
            );

        }

        if (this.pedido.canal === "TELEFONO") {

            if (!this.pedido.clienteNombre) {

                throw new Error(
                    "Ingrese el nombre del cliente para el pedido telefónico."
                );

            }

            if (!this.pedido.telefonoEntrega) {

                throw new Error(
                    "Ingrese el teléfono de contacto para el pedido telefónico."
                );

            }

            if (!this.pedido.direccionEntrega) {

                throw new Error(
                    "Ingrese la dirección de entrega para el pedido telefónico."
                );

            }

        }

        return this;

    }

    build() {

        this.validar();

        const resultado = { ...this.pedido };

        this.reset();

        return resultado;

    }

}

export default PedidoBuilder;
