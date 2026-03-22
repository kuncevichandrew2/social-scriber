"""
LangGraph: generate_post

Trigger: user hits "Generate".
Nodes:
  1. parse_notes — clean up user notes; if URL detected, fetch and summarise
  2. retrieve_context — query Qdrant for top-3 similar past posts
  3. build_prompt — assemble system + few-shot + user message
  4. stream_llm — call OpenRouter with streaming; yield tokens via SSE
  5. refine (loop) — if user sends follow-up, re-run from build_prompt
"""

from __future__ import annotations

from typing import Any, TypedDict

from langgraph.graph import END, StateGraph


class GenerateState(TypedDict):
    user_id: str
    notes: str
    target_platform: str
    style_summary: str
    exemplar_posts: list[str]
    similar_posts: list[str]
    prompt: str
    generated_text: str
    refinement_instruction: str | None


async def parse_notes(state: GenerateState) -> dict[str, Any]:
    # TODO: Clean up notes; if URL detected, fetch and summarise
    return {"notes": state["notes"]}


async def retrieve_context(state: GenerateState) -> dict[str, Any]:
    # TODO: Query Qdrant for top-3 similar past posts
    return {"similar_posts": []}


async def build_prompt(state: GenerateState) -> dict[str, Any]:
    # TODO: Assemble system (style guide) + few-shot (exemplars) + user message
    return {"prompt": ""}


async def stream_llm(state: GenerateState) -> dict[str, Any]:
    # TODO: Call OpenRouter with streaming
    return {"generated_text": ""}


def should_refine(state: GenerateState) -> str:
    if state.get("refinement_instruction"):
        return "build_prompt"
    return END


def build_generate_graph() -> StateGraph:
    graph = StateGraph(GenerateState)

    graph.add_node("parse_notes", parse_notes)
    graph.add_node("retrieve_context", retrieve_context)
    graph.add_node("build_prompt", build_prompt)
    graph.add_node("stream_llm", stream_llm)

    graph.set_entry_point("parse_notes")
    graph.add_edge("parse_notes", "retrieve_context")
    graph.add_edge("retrieve_context", "build_prompt")
    graph.add_edge("build_prompt", "stream_llm")
    graph.add_conditional_edges("stream_llm", should_refine)

    return graph
