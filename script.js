
let usuarioEditando = null;
let tareaEditando = null;


function inicializarDatos() {
  
  if (!localStorage.getItem("usuarios")) {
    localStorage.setItem("usuarios", JSON.stringify([]));
  }
  if (!localStorage.getItem("tareas")) {
    localStorage.setItem("tareas", JSON.stringify([]));
  }

  cargarUsuarios();
  cargarTareas();
}

s
function mostrarMensaje(elementId, mensaje, tipo) {
  const elemento = document.getElementById(elementId);
  elemento.innerHTML = `<div class="status-message status-${tipo}">${mensaje}</div>`;

 
  setTimeout(() => {
    elemento.innerHTML = "";
  }, 3000);
}


function agregarUsuario() {
  const nombre = document.getElementById("usuarioNombre").value.trim();
  const descripcion = document
    .getElementById("usuarioDescripcion")
    .value.trim();
  const celular = document.getElementById("usuarioCelular").value.trim();

  if (!nombre || !descripcion || !celular) {
    mostrarMensaje(
      "usuarioStatus",
      "Por favor complete todos los campos",
      "error"
    );
    return;
  }

  
  const usuarios = JSON.parse(localStorage.getItem("usuarios"));

  if (usuarioEditando) {
    
    const usuarioIndex = usuarios.findIndex(
      (u) => u.id === usuarioEditando
    );
    if (usuarioIndex !== -1) {
      usuarios[usuarioIndex] = {
        id: usuarioEditando,
        nombre: nombre,
        descripcion: descripcion,
        celular: celular,
      };
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      mostrarMensaje(
        "usuarioStatus",
        "Usuario actualizado correctamente",
        "success"
      );
    }
  } else {
    
    const nuevoUsuario = {
      id: Date.now(), 
      nombre: nombre,
      descripcion: descripcion,
      celular: celular,
    };
    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mostrarMensaje(
      "usuarioStatus",
      "Usuario agregado correctamente",
      "success"
    );
  }

  limpiarUsuario();
  cargarUsuarios();
}

function limpiarUsuario() {
  document.getElementById("usuarioNombre").value = "";
  document.getElementById("usuarioDescripcion").value = "";
  document.getElementById("usuarioCelular").value = "";
  usuarioEditando = null;
  document.getElementById("cancelarUsuarioBtn").style.display = "none";
}

function cancelarEdicionUsuario() {
  limpiarUsuario();
  mostrarMensaje("usuarioStatus", "Edición cancelada", "success");
}

function editarUsuario(id) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios"));
  const usuario = usuarios.find((u) => u.id === id);

  if (usuario) {
    document.getElementById("usuarioNombre").value = usuario.nombre;
    document.getElementById("usuarioDescripcion").value =
      usuario.descripcion;
    document.getElementById("usuarioCelular").value = usuario.celular;
    usuarioEditando = id;
    document.getElementById("cancelarUsuarioBtn").style.display =
      "inline-block";
    mostrarMensaje(
      "usuarioStatus",
      "Editando usuario: " + usuario.nombre,
      "success"
    );
  }
}

function eliminarUsuario(id) {
  if (confirm("¿Está seguro de eliminar este usuario?")) {
    const usuarios = JSON.parse(localStorage.getItem("usuarios"));
    const usuariosFiltrados = usuarios.filter((u) => u.id !== id);
    localStorage.setItem("usuarios", JSON.stringify(usuariosFiltrados));
    mostrarMensaje(
      "usuarioStatus",
      "Usuario eliminado correctamente",
      "success"
    );
    cargarUsuarios();
  }
}

function cargarUsuarios() {
  const usuarios = JSON.parse(localStorage.getItem("usuarios"));
  const tbody = document.querySelector("#tablaUsuarios tbody");
  tbody.innerHTML = "";

  if (usuarios.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="4" style="text-align:center; padding: 1.5rem;">No hay usuarios registrados</td></tr>';
  } else {
    usuarios.forEach((usuario) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
      <td>${usuario.nombre}</td>
      <td>${usuario.descripcion}</td>
      <td>${usuario.celular}</td>
      <td class="action-buttons">
        <button class="btn btn-primary" onclick="editarUsuario(${usuario.id})">Editar</button>
        <button class="btn btn-danger" onclick="eliminarUsuario(${usuario.id})">Eliminar</button>
      </td>
    `;
      tbody.appendChild(tr);
    });
  }

  actualizarSelectUsuarios(usuarios);
}


function agregarTarea() {
  const titulo = document.getElementById("tareaTitulo").value.trim();
  const descripcion = document
    .getElementById("tareaDescripcion")
    .value.trim();
  const usuarioId = parseInt(
    document.getElementById("tareaUsuario").value
  );

  if (!titulo || !descripcion || !usuarioId) {
    mostrarMensaje(
      "tareaStatus",
      "Por favor complete todos los campos",
      "error"
    );
    return;
  }

  
  const tareas = JSON.parse(localStorage.getItem("tareas"));

  if (tareaEditando) {
    
    const tareaIndex = tareas.findIndex((t) => t.id === tareaEditando);
    if (tareaIndex !== -1) {
      tareas[tareaIndex] = {
        id: tareaEditando,
        titulo: titulo,
        descripcion: descripcion,
        usuarioId: usuarioId,
      };
      localStorage.setItem("tareas", JSON.stringify(tareas));
      mostrarMensaje(
        "tareaStatus",
        "Tarea actualizada correctamente",
        "success"
      );
    }
  } else {
    
    const nuevaTarea = {
      id: Date.now(), 
      titulo: titulo,
      descripcion: descripcion,
      usuarioId: usuarioId,
    };
    tareas.push(nuevaTarea);
    localStorage.setItem("tareas", JSON.stringify(tareas));
    mostrarMensaje(
      "tareaStatus",
      "Tarea agregada correctamente",
      "success"
    );
  }

  limpiarTarea();
  cargarTareas();
}

function editarTarea(id) {
  const tareas = JSON.parse(localStorage.getItem("tareas"));
  const tarea = tareas.find((t) => t.id === id);

  if (tarea) {
    document.getElementById("tareaTitulo").value = tarea.titulo;
    document.getElementById("tareaDescripcion").value = tarea.descripcion;
    document.getElementById("tareaUsuario").value = tarea.usuarioId;
    tareaEditando = id;
    document.getElementById("cancelarTareaBtn").style.display =
      "inline-block";
    mostrarMensaje(
      "tareaStatus",
      "Editando tarea: " + tarea.titulo,
      "success"
    );
  }
}

function eliminarTarea(id) {
  if (confirm("¿Está seguro de eliminar esta tarea?")) {
    const tareas = JSON.parse(localStorage.getItem("tareas"));
    const tareasFiltradas = tareas.filter((t) => t.id !== id);
    localStorage.setItem("tareas", JSON.stringify(tareasFiltradas));
    mostrarMensaje(
      "tareaStatus",
      "Tarea eliminada correctamente",
      "success"
    );
    cargarTareas();
  }
}

function limpiarTarea() {
  document.getElementById("tareaTitulo").value = "";
  document.getElementById("tareaDescripcion").value = "";
  document.getElementById("tareaUsuario").value = "";
  tareaEditando = null;
  document.getElementById("cancelarTareaBtn").style.display = "none";
}

function cancelarEdicionTarea() {
  limpiarTarea();
  mostrarMensaje("tareaStatus", "Edición cancelada", "success");
}

function cargarTareas() {
  const tareas = JSON.parse(localStorage.getItem("tareas"));
  const usuarios = JSON.parse(localStorage.getItem("usuarios"));
  const tbody = document.querySelector("#tablaTareas tbody");
  tbody.innerHTML = "";

  if (tareas.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="4" style="text-align:center; padding: 1.5rem;">No hay tareas registradas</td></tr>';
  } else {
    tareas.forEach((tarea) => {
      const usuario = usuarios.find((u) => u.id === tarea.usuarioId);
      const tr = document.createElement("tr");
      tr.innerHTML = `
      <td>${tarea.titulo}</td>
      <td>${tarea.descripcion}</td>
      <td>${usuario ? usuario.nombre : "Usuario no encontrado"}</td>
      <td class="action-buttons">
        <button class="btn btn-primary" onclick="editarTarea(${
          tarea.id
        })">Editar</button>
        <button class="btn btn-danger" onclick="eliminarTarea(${
          tarea.id
        })">Eliminar</button>
      </td>
    `;
      tbody.appendChild(tr);
    });
  }
}

function actualizarSelectUsuarios(usuarios) {
  const select = document.getElementById("tareaUsuario");
  select.innerHTML = '<option value="">Seleccionar usuario</option>';

  usuarios.forEach((usuario) => {
    const option = document.createElement("option");
    option.value = usuario.id;
    option.textContent = usuario.nombre;
    select.appendChild(option);
  });
}


document.addEventListener("DOMContentLoaded", function () {
  console.log("Inicializando aplicación...");
  inicializarDatos();
});