<template>
  <Respuesta
    pregunta="¿Qué gas toman las plantas para la fotosíntesis?"
    :opciones="[
      { id: 'o2', nombre: 'Oxígeno' },
      { id: 'co2', nombre: 'Dióxido de carbono' },
      { id: 'n2', nombre: 'Nitrógeno' },
    ]"
    correcta="co2"
    explica="Con él, agua y luz fabrican azúcar, y sueltan oxígeno."
    falla="Ese no. Piensa en el gas que soltamos al respirar."
  />
</template>
