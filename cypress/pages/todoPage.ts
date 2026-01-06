class TodoPage {
  newTodoInput() {
    return cy.get('.new-todo');
  }

  todoItems() {
    return cy.get('.todo-list li');
  }

  toggleTodo(index: number) {
    return this.todoItems().eq(index).find('.toggle').click();
  }

  deleteTodo(index: number) {
    this.todoItems().eq(index).trigger('mouseover');
    return this.todoItems().eq(index).find('.destroy').click({ force: true });
  }

  clearCompleted() {
    return cy.get('.clear-completed').click();
  }

  filterAll() {
    return cy.contains('All').click();
  }

  filterActive() {
    return cy.contains('Active').click();
  }

  filterCompleted() {
    return cy.contains('Completed').click();
  }

  visit() {
    cy.visit('/');
  }

  addTodo(text: string) {
    this.newTodoInput().type(`${text}{enter}`);
  }

  editTodo(index: number, newText: string) {
    this.todoItems()
      .eq(index)
      .dblclick()
      .find('.edit')
      .clear()
      .type(`${newText}{enter}`);
  }
}

export default new TodoPage();
